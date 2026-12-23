/*
	RaycasterManager.js
	-------------------

	This file provides a class that abstracts some of the Raycasting logic for ThreeJS,
	so we can write the rest of the game more easier.

	Only deliberate clicks count: a press & release of one button / finger in (nearly) the same spot.
	Dragging to rotate, panning, pinching or scrolling never triggers a hit.
*/

// three
import * as THREE from 'three';

// app
import ThreeScene from './ThreeScene';

// how far (in screen pixels) the pointer can wander between press & release and still be a click.
// Fingers wobble more than a mouse does.
const CLICK_SLOP_MOUSE = 5;
const CLICK_SLOP_TOUCH = 12;

// RaycasterManager class
class RaycasterManager {

	/**
	 * Constructs the raycaster manager
	 * @param {ThreeScene} threeScene - reference to our games scene
	 */
	constructor(threeScene) {

		// save our ThreeScene & break out it's components
		this.threeScene = threeScene;

		// true if we're enabled for raycasting
		this.enabled = true;

		// create a raycaster & mouse vector
		this.raycaster = new THREE.Raycaster();
		this.mouse = new THREE.Vector2();

		// array of listeners for hits
		this.listeners = [];

		// the meshes that can be hit (null = every mesh in the scene)
		this.filter = null;

		// when true, anything solid in front of a target blocks the click (see setOcclusion)
		this.occlusion = false;
		this.clickThroughIDs = new Set();
		this.clickThroughMaterials = new Set();

		// the press in progress: { id, x, y, slop, isClick }
		this.press = null;

		// bound once, so destroy() can remove the same functions again
		this.handlers = {
			pointerdown: this.onPointerDown.bind(this),
			pointermove: this.onPointerMove.bind(this),
			pointercancel: this.onPointerCancel.bind(this),
			wheel: this.onWheel.bind(this),
			click: this.onClick.bind(this),
		};

		// wait for our scene to be ready
		this.threeScene.ifOrWhenSceneIsReady(this.onReady.bind(this));
	}


	/**
	 * When our ThreeScene is ready we can save these variables locally
	 */
	onReady() {

		// we could've been destroyed while waiting, or already be set up
		if (this.destroyed || this.container) return;

		// save our scene, camera, renderer & container
		this.scene = this.threeScene.scene;
		this.camera = this.threeScene.camera;
		this.renderer = this.threeScene.renderer;
		this.container = this.threeScene.renderContainer;

		// Bind the pointer handlers now that we have all the refs we need
		for (const [type, handler] of Object.entries(this.handlers))
			this.container.addEventListener(type, handler, { passive: true });
	}


	/**
	 * A press starts: remember where, so we can tell a click from a drag later
	 *
	 * @param {PointerEvent} event - The JavaScript event
	 */
	onPointerDown(event) {

		// a second finger means pinch / two finger pan, which is never a click
		if (!event.isPrimary) {
			if (this.press) this.press.isClick = false;
			return;
		}

		this.press = {
			id: event.pointerId,
			x: event.clientX,
			y: event.clientY,
			slop: event.pointerType === 'mouse' ? CLICK_SLOP_MOUSE : CLICK_SLOP_TOUCH,
			isClick: true,
		};
	}


	/**
	 * Once the pointer has strayed from where it was pressed it's a drag, even if it comes back
	 *
	 * @param {PointerEvent} event - The JavaScript event
	 */
	onPointerMove(event) {
		const press = this.press;
		if (!press || press.id !== event.pointerId) return;
		if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > press.slop)
			press.isClick = false;
	}


	/**
	 * The browser took the pointer away, so there's no click coming
	 */
	onPointerCancel() {
		if (this.press) this.press.isClick = false;
	}


	/**
	 * Zooming with a button held down isn't a click either
	 */
	onWheel() {
		if (this.press) this.press.isClick = false;
	}


	/**
	 * Handle when our ThreeJS container is clicked so we can do the RayCast logic
	 *
	 * @param {MouseEvent} event - The JavaScript event
	 */
	onClick(event) {

		// browsers also send a click at the end of a drag, so check it really was one
		const press = this.press;
		this.press = null;
		if (!press || !press.isClick) return;

		// if we're not enabled, don't do anything
		if (!this.enabled) return;

		// Calculate mouse position in normalized device coordinates (-1 to +1)
		const rect = this.container.getBoundingClientRect();
		this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
		this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

		// If there's a hit, call all listeners with it
		const hit = this.pick(this.mouse);
		if (hit) {
			for (const listener of [...this.listeners])
				listener(hit);
		}
	}


	/**
	 * Finds the target under a point on the screen
	 *
	 * @param {THREE.Vector2} point - normalized device coordinates (-1 to +1)
	 * @returns {Object|null} the ThreeJS intersection, or null when there's no target (or it's blocked)
	 */
	pick(point) {

		// Update the picking ray with the camera and the position
		this.raycaster.setFromCamera(point, this.camera);

		// everything under the pointer, nearest first
		for (const hit of this.raycaster.intersectObjects(this.scene.children)) {

			if (!this.filter || this.filter.has(hit.object))
				return hit;

			if (this.occlusion && this.blocksClicks(hit))
				return null;
		}
		return null;
	}


	/**
	 * True if what the ray hit is something solid the player can't see through
	 *
	 * @param {Object} hit - the ThreeJS intersection
	 */
	blocksClicks(hit) {

		// the snow is points, not a mesh
		if (!hit.object.isMesh) return false;

		// hidden (e.g. the unwrapped #GiftBox) or on this year's click-through list
		for (let obj = hit.object; obj; obj = obj.parent) {
			if (!obj.visible) return false;
			const id = (obj.userData.name || obj.name).split(' ')[0];
			if (this.clickThroughIDs.has(id)) return false;
		}

		let material = hit.object.material;
		if (Array.isArray(material)) material = material[hit.face.materialIndex];
		if (this.clickThroughMaterials.has(material.name)) return false;

		// cutouts (the cardboard standees): only the printed part blocks, not the empty area around it
		if (material.alphaTest > 0 && material.map && hit.uv)
			return this.textureAlpha(material.map, hit.uv) >= material.alphaTest;

		return true;
	}


	/**
	 * Reads how opaque a texture is at one spot
	 *
	 * @param {THREE.Texture} texture - the texture to look at
	 * @param {THREE.Vector2} uv - where to look
	 * @returns {Number} 0 (empty) to 1 (solid)
	 */
	textureAlpha(texture, uv) {
		const image = texture.image;
		const { x, y } = texture.transformUv(uv.clone());
		const canvas = document.createElement('canvas');
		canvas.width = canvas.height = 1;
		const ctx = canvas.getContext('2d');
		ctx.drawImage(image,
			-Math.min(Math.floor(x * image.width), image.width - 1),
			-Math.min(Math.floor(y * image.height), image.height - 1));
		return ctx.getImageData(0, 0, 1, 1).data[3] / 255;
	}


	/**
	 * If we want to filter the objects we raycast against, we can set them here
	 *
	 * @param {Array|Object3D} objects - the objects that can be hit (including everything inside them)
	 */
	setFilter(objects) {
		this.filter = new Set();
		for (const object of [objects].flat())
			object.traverse(child => this.filter.add(child));
	}


	/**
	 * Makes solid objects block clicks on whatever is behind them
	 *
	 * @param {Array<String>} clickThrough - things that should NOT block: '#ObjectName' for an object
	 * 		(and everything inside it), or 'material:Name' for just the parts using that material
	 */
	setOcclusion(clickThrough = []) {
		const prefix = 'material:';
		this.occlusion = true;
		this.clickThroughIDs = new Set(clickThrough.filter(name => !name.startsWith(prefix)));
		this.clickThroughMaterials = new Set(
			clickThrough.filter(name => name.startsWith(prefix)).map(name => name.slice(prefix.length)));
	}


	/**
	 * Allow subscribers to listen to hits from this Raycaster
	 *
	 * @param {Function} callback - call back function for when we find a hit
	 */
	onHit(callback) {
		if (typeof callback === 'function') {
			this.listeners.push(callback);
		} else {
			throw new Error('Callback must be a function.');
		}
	}


	/**
	 * Stop listening for clicks
	 */
	destroy() {
		this.destroyed = true;
		if (this.container) {
			for (const [type, handler] of Object.entries(this.handlers))
				this.container.removeEventListener(type, handler);
		}
		this.listeners = [];
	}

}

export default RaycasterManager;
