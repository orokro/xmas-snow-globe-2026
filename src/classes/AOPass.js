/*
	AOPass.js
	---------

	Experimental screen-space ambient occlusion for the snow globe (three.js r157's SSAOPass, tweaked):

	- the glass (anything transparent) and the snow particles are hidden while the depth/normals are
	  drawn, so the occlusion comes from the scene inside the globe, not from the glass in front of it
	- the camera's matrices are refreshed every frame (the game switches between several cameras)
	- 'strength' fades the effect in/out (0 = off, 1 = full)
	- 'radius' and 'maxDistance' are in scene units (the globe is ~2.4 units across)
	- 'skipMaterials' (material names without .001 suffixes) and the avatar pictures are left out:
	  they're hidden while depth/normals are drawn (so e.g. a standee's flat card doesn't shade what's
	  behind it), and a mask of where they are on screen keeps the AO off their own pixels

	Used by SharpenPass.js, which runs it between the scene render and the sharpen/tone map step.
	Knobs live in LightingSettings.js (?lightdebug panel).
*/

// threeJS imports
import * as THREE from 'three';
import { SSAOPass } from 'three/examples/jsm/postprocessing/SSAOPass.js';
import { materialBaseName } from './LightingSettings.js';

// mask pass: white where a skipped material is (honouring its alpha cutout), black elsewhere
const MASK_VERTEX = /* glsl */`
	varying vec2 vUv;
	void main() {
		vUv = uv;
		gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
	}
`;
const MASK_FRAGMENT = /* glsl */`
	uniform sampler2D map;
	uniform float useMap;
	uniform float alphaTest;
	uniform float white;
	varying vec2 vUv;
	void main() {
		if (useMap > 0.5 && texture2D(map, vUv).a < alphaTest) discard;
		gl_FragColor = vec4(vec3(white), 1.0);
	}
`;

export class AOPass extends SSAOPass {

	constructor(scene, camera, width, height) {
		super(scene, camera, width, height, 32);

		this.strength = 1;
		this.radius = 0.15;
		this.maxDistanceUnits = 0.15;
		this.skipMaterials = new Set();

		this.maskRenderTarget = new THREE.WebGLRenderTarget(width, height);
		this.maskMaterials = new WeakMap();
		this.blackMaskMaterial = new THREE.ShaderMaterial({
			uniforms: { map: { value: null }, useMap: { value: 0 }, alphaTest: { value: 0 }, white: { value: 0 } },
			vertexShader: MASK_VERTEX, fragmentShader: MASK_FRAGMENT, side: THREE.DoubleSide,
		});

		// multiplies the frame by mix(1, ao, strength), keeping the frame's (premultiplied) alpha
		this.applyMaterial = new THREE.ShaderMaterial({
			uniforms: {
				tDiffuse: { value: null },
				tMask: { value: null },
				useMask: { value: 0 },
				strength: { value: 1 },
			},
			vertexShader: /* glsl */`
				varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
				}
			`,
			fragmentShader: /* glsl */`
				uniform sampler2D tDiffuse;
				uniform sampler2D tMask;
				uniform float useMask;
				uniform float strength;
				varying vec2 vUv;
				void main() {
					float ao = texture2D(tDiffuse, vUv).r;
					if (useMask > 0.5)
						ao = mix(ao, 1.0, texture2D(tMask, vUv).r);
					gl_FragColor = vec4(vec3(mix(1.0, ao, strength)), 1.0);
				}
			`,
			transparent: true,
			depthTest: false,
			depthWrite: false,
			blending: THREE.CustomBlending,
			blendSrc: THREE.DstColorFactor,
			blendDst: THREE.ZeroFactor,
			blendEquation: THREE.AddEquation,
			blendSrcAlpha: THREE.ZeroFactor,
			blendDstAlpha: THREE.OneFactor,
			blendEquationAlpha: THREE.AddEquation,
		});
	}

	// avatar pictures & the materials picked in the panel
	isSkipped(mat) {
		return /^avatar/i.test(mat.name) || this.skipMaterials.has(materialBaseName(mat.name));
	}

	// also hide the glass, anything else see-through, and the skipped materials while drawing depth/normals
	overrideVisibility() {
		super.overrideVisibility();
		this.scene.traverse(obj => {
			if (!obj.isMesh || !obj.material) return;
			const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
			if (mats.some(m => m.transparent || m.transmission > 0 || this.isSkipped(m)))
				obj.visible = false;
		});
	}

	// white mask material for one skipped material (keeps its alpha cutout, e.g. the standees)
	getMaskMaterial(mat) {
		let m = this.maskMaterials.get(mat);
		if (!m) {
			m = this.blackMaskMaterial.clone();
			m.uniforms.white.value = 1;
			m.uniforms.map.value = mat.map || null;
			m.uniforms.useMap.value = (mat.map && mat.alphaTest > 0) ? 1 : 0;
			m.uniforms.alphaTest.value = mat.alphaTest || 0;
			this.maskMaterials.set(mat, m);
		}
		return m;
	}

	// draws the skip mask into maskRenderTarget; returns false if nothing on screen is skipped
	renderMask(renderer) {
		const changed = [];
		let anySkipped = false;
		this.scene.traverse(obj => {
			if (obj.isPoints || obj.isLine || obj.isSprite) {
				changed.push([obj, obj.material, obj.visible]);
				obj.visible = false;
				return;
			}
			if (!obj.isMesh || !obj.material) return;
			const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
			changed.push([obj, obj.material, obj.visible]);
			if (mats.some(m => m.transparent || m.transmission > 0)) {
				obj.visible = false;
				return;
			}
			const skipped = mats.find(m => this.isSkipped(m));
			if (skipped) anySkipped = true;
			obj.material = skipped ? this.getMaskMaterial(skipped) : this.blackMaskMaterial;
		});

		if (anySkipped) {
			const bg = this.scene.background;
			this.scene.background = null;
			const oldClear = renderer.getClearColor(new THREE.Color());
			const oldAlpha = renderer.getClearAlpha();
			const oldAutoClear = renderer.autoClear;
			renderer.autoClear = false;
			renderer.setRenderTarget(this.maskRenderTarget);
			renderer.setClearColor(0x000000, 1);
			renderer.clear();
			renderer.render(this.scene, this.camera);
			renderer.setClearColor(oldClear, oldAlpha);
			renderer.autoClear = oldAutoClear;
			this.scene.background = bg;
		}

		changed.forEach(([obj, mat, vis]) => { obj.material = mat; obj.visible = vis; });
		return anySkipped;
	}

	setSize(width, height) {
		super.setSize(width, height);
		this.maskRenderTarget?.setSize(width, height);
	}

	render(renderer, writeBuffer, readBuffer) {

		// follow whichever camera the game is using this frame
		const cam = this.camera;
		const ssao = this.ssaoMaterial.uniforms;
		ssao.cameraNear.value = cam.near;
		ssao.cameraFar.value = cam.far;
		ssao.cameraProjectionMatrix.value.copy(cam.projectionMatrix);
		ssao.cameraInverseProjectionMatrix.value.copy(cam.projectionMatrixInverse);

		// scene units -> what the shader wants (kernel radius is view space; distances are 0..1 of near..far)
		this.kernelRadius = this.radius;
		this.minDistance = 0.00001 / (cam.far - cam.near) * 100;
		this.maxDistance = this.maxDistanceUnits / (cam.far - cam.near);

		// depth + normals, then the raw AO, then blur it
		this.overrideVisibility();
		this.renderOverride(renderer, this.normalMaterial, this.normalRenderTarget, 0x7777ff, 1.0);
		this.restoreVisibility();
		ssao.kernelRadius.value = this.kernelRadius;
		ssao.minDistance.value = this.minDistance;
		ssao.maxDistance.value = this.maxDistance;
		this.renderPass(renderer, this.ssaoMaterial, this.ssaoRenderTarget);
		this.renderPass(renderer, this.blurMaterial, this.blurRenderTarget);

		// copy the frame across, then darken it by the AO
		const target = this.renderToScreen ? null : writeBuffer;
		this.copyMaterial.uniforms.tDiffuse.value = readBuffer.texture;
		this.copyMaterial.blending = THREE.NoBlending;
		this.renderPass(renderer, this.copyMaterial, target);
		this.applyMaterial.uniforms.tDiffuse.value = this.blurRenderTarget.texture;
		this.applyMaterial.uniforms.strength.value = this.strength;
		this.applyMaterial.uniforms.useMask.value = this.renderMask(renderer) ? 1 : 0;
		this.applyMaterial.uniforms.tMask.value = this.maskRenderTarget.texture;
		this.renderPass(renderer, this.applyMaterial, target);
	}
}
