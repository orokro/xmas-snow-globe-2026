/*
	SharpenPass.js
	--------------

	Post FX for the snow globe: renders the scene into a buffer, then draws it to the screen
	through a small sharpen filter (a 4-neighbour unsharp mask).

	The canvas is transparent (the CSS background shows through the glass), so the buffer holds
	premultiplied colour. We un-premultiply before the linear -> sRGB conversion and premultiply
	again after, otherwise the see-through glass comes out much brighter than with a direct render.

	Tweak live from the URL: ?sharpen=0.6 (0 turns the filter off and renders directly, like before).

	It also does the tone mapping (three.js skips tone mapping when rendering into a buffer), see
	LightingSettings.js: 0 none, 1 linear, 2 reinhard, 3 cineon, 4 ACES filmic (same maths as three.js r157).
*/

// threeJS imports
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { AOPass } from './AOPass.js';

// default strength of the sharpen filter (0 = off)
export const DEFAULT_SHARPEN = 0.35;

const SharpenShader = {

	uniforms: {
		tDiffuse: { value: null },
		texel: { value: new THREE.Vector2(1 / 1024, 1 / 1024) },
		amount: { value: DEFAULT_SHARPEN },
		uToneMapping: { value: 0 },
		uExposure: { value: 1 },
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
		uniform vec2 texel;
		uniform float amount;
		uniform int uToneMapping;
		uniform float uExposure;
		varying vec2 vUv;

		vec3 sg_RRTAndODTFit(vec3 v) {
			vec3 a = v * (v + 0.0245786) - 0.000090537;
			vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
			return a / b;
		}

		vec3 sg_toneMap(vec3 c) {
			if (uToneMapping == 1) return uExposure * c;
			if (uToneMapping == 2) { c *= uExposure; return c / (vec3(1.0) + c); }
			if (uToneMapping == 3) {
				c *= uExposure;
				c = max(vec3(0.0), c - 0.004);
				return pow((c * (6.2 * c + 0.5)) / (c * (6.2 * c + 1.7) + 0.06), vec3(2.2));
			}
			if (uToneMapping == 4) {
				const mat3 inMat = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
				const mat3 outMat = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
				c *= uExposure / 0.6;
				c = outMat * sg_RRTAndODTFit(inMat * c);
			}
			return c;
		}

		// premultiplied linear -> tone mapped, premultiplied sRGB
		vec4 toSRGB(vec4 p) {
			if (p.a <= 0.0001) return vec4(0.0);
			vec3 c = clamp(sg_toneMap(p.rgb / p.a), 0.0, 1.0);
			c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
			return vec4(c * p.a, p.a);
		}

		void main() {
			vec4 center = toSRGB(texture2D(tDiffuse, vUv));
			vec4 n = toSRGB(texture2D(tDiffuse, vUv + vec2(0.0, texel.y)));
			vec4 s = toSRGB(texture2D(tDiffuse, vUv - vec2(0.0, texel.y)));
			vec4 e = toSRGB(texture2D(tDiffuse, vUv + vec2(texel.x, 0.0)));
			vec4 w = toSRGB(texture2D(tDiffuse, vUv - vec2(texel.x, 0.0)));

			// sharpen colour only; alpha stays as rendered so the globe's outline doesn't get a halo
			vec3 rgb = center.rgb * (1.0 + 4.0 * amount) - (n.rgb + s.rgb + e.rgb + w.rgb) * amount;
			gl_FragColor = vec4(clamp(rgb, 0.0, center.a), center.a);
		}
	`,
};


/**
 * Wraps an EffectComposer: scene -> sharpen -> screen
 */
export class SharpenPass {

	constructor(renderer, scene, camera, amount = DEFAULT_SHARPEN) {

		this.renderer = renderer;
		this.composer = new EffectComposer(renderer);

		this.renderPass = new RenderPass(scene, camera);
		this.composer.addPass(this.renderPass);

		// optional ambient occlusion (off until setAO turns it on), see AOPass.js
		const size = renderer.getDrawingBufferSize(new THREE.Vector2());
		this.aoPass = new AOPass(scene, camera || new THREE.PerspectiveCamera(), size.x, size.y);
		this.aoPass.enabled = false;
		this.composer.addPass(this.aoPass);

		this.sharpenPass = new ShaderPass(SharpenShader);
		this.sharpenPass.uniforms.amount.value = amount;
		this.sharpenPass.material.toneMapped = false;	// we tone map ourselves, don't let three.js inject its own
		this.composer.addPass(this.sharpenPass);

		this.updateTexel();
	}

	// strength of the filter
	set amount(v) { this.sharpenPass.uniforms.amount.value = v; }
	get amount() { return this.sharpenPass.uniforms.amount.value; }

	// ambient occlusion knobs (strength 0 = off)
	setAO(strength, radius, maxDistance) {
		this.aoPass.enabled = strength > 0;
		this.aoPass.strength = strength;
		this.aoPass.radius = radius;
		this.aoPass.maxDistanceUnits = maxDistance;
	}

	// tone mapping mode (see the shader) & exposure
	setToneMapping(mode, exposure) {
		this.sharpenPass.uniforms.uToneMapping.value = mode;
		this.sharpenPass.uniforms.uExposure.value = exposure;
	}

	// keep the composer in step with the renderer's size (call after renderer.setSize)
	setSize(width, height) {
		this.composer.setPixelRatio(this.renderer.getPixelRatio());
		this.composer.setSize(width, height);
		this.updateTexel();
	}

	updateTexel() {
		const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
		this.sharpenPass.uniforms.texel.value.set(1 / size.x, 1 / size.y);
	}

	render(scene, camera) {
		this.renderPass.scene = scene;
		this.renderPass.camera = camera;
		this.aoPass.scene = scene;
		this.aoPass.camera = camera;
		this.composer.render();
	}
}
