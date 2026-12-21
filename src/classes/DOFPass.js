/*
	DOFPass.js
	----------

	Opt-in depth of field for the snow globe (three.js r157's BokehPass, tweaked):

	- keeps the frame's alpha (the stock shader forces it to 1, which would hide the CSS background)
	- the glass and anything else see-through (and the snow) are left out of the depth render, so the
	  focus is on the scene inside the globe, not the glass in front of it
	- follows whichever camera the game is using, and focuses at the globe's centre (+ an offset)

	Used by SharpenPass.js; knobs in LightingSettings.js (?lightdebug panel). Disabled = no cost.
*/

// threeJS imports
import * as THREE from 'three';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';

export class DOFPass extends BokehPass {

	constructor(scene, camera) {
		super(scene, camera, { focus: 5, aperture: 0.02, maxblur: 0.01 });
		this.materialBokeh.fragmentShader = this.materialBokeh.fragmentShader.replace('gl_FragColor.a = 1.0;', '');
		this.materialBokeh.needsUpdate = true;

		// where to focus (world space) & how far in front (+) / behind (-) of it
		this.focusPoint = new THREE.Vector3();
		this.focusOffset = 0;
		this._tmp = new THREE.Vector3();
	}

	render(renderer, writeBuffer, readBuffer) {

		const cam = this.camera;
		this.uniforms.aspect.value = cam.aspect;
		this.uniforms.focus.value = Math.max(0.01, cam.position.distanceTo(this.focusPoint) - this.focusOffset);

		// hide the glass / see-through things / snow while the depth is drawn
		const hidden = [];
		this.scene.traverse(obj => {
			if (!obj.visible) return;
			const mats = obj.material ? (Array.isArray(obj.material) ? obj.material : [obj.material]) : [];
			if (obj.isPoints || obj.isLine || obj.isSprite || (obj.isMesh && mats.some(m => m.transparent || m.transmission > 0))) {
				obj.visible = false;
				hidden.push(obj);
			}
		});

		// depth of what's left (same as BokehPass.render)
		this.scene.overrideMaterial = this.materialDepth;
		renderer.getClearColor(this._oldClearColor);
		const oldClearAlpha = renderer.getClearAlpha();
		const oldAutoClear = renderer.autoClear;
		renderer.autoClear = false;
		renderer.setClearColor(0xffffff);
		renderer.setClearAlpha(1.0);
		renderer.setRenderTarget(this.renderTargetDepth);
		renderer.clear();
		renderer.render(this.scene, cam);
		this.scene.overrideMaterial = null;
		hidden.forEach(o => o.visible = true);

		// blur the frame by depth
		this.uniforms.tColor.value = readBuffer.texture;
		this.uniforms.nearClip.value = cam.near;
		this.uniforms.farClip.value = cam.far;
		renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
		renderer.setClearColor(0x000000, 0);
		renderer.clear();
		this.fsQuad.render(renderer);

		renderer.setClearColor(this._oldClearColor);
		renderer.setClearAlpha(oldClearAlpha);
		renderer.autoClear = oldAutoClear;
	}
}
