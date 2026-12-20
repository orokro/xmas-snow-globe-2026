/*
	SharpenPass.js
	--------------

	Post FX for the snow globe: renders the scene into a buffer, then draws it to the screen
	through a small sharpen filter (a 4-neighbour unsharp mask).

	The canvas is transparent (the CSS background shows through the glass), so the buffer holds
	premultiplied colour. We un-premultiply before the linear -> sRGB conversion and premultiply
	again after, otherwise the see-through glass comes out much brighter than with a direct render.

	Tweak live from the URL: ?sharpen=0.6 (0 turns the filter off and renders directly, like before).
*/

// threeJS imports
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

// default strength of the sharpen filter (0 = off)
export const DEFAULT_SHARPEN = 0.35;

const SharpenShader = {

	uniforms: {
		tDiffuse: { value: null },
		texel: { value: new THREE.Vector2(1 / 1024, 1 / 1024) },
		amount: { value: DEFAULT_SHARPEN },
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
		varying vec2 vUv;

		// premultiplied linear -> premultiplied sRGB
		vec4 toSRGB(vec4 p) {
			if (p.a <= 0.0001) return vec4(0.0);
			vec3 c = clamp(p.rgb / p.a, 0.0, 1.0);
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

		this.sharpenPass = new ShaderPass(SharpenShader);
		this.sharpenPass.uniforms.amount.value = amount;
		this.composer.addPass(this.sharpenPass);

		this.updateTexel();
	}

	// strength of the filter
	set amount(v) { this.sharpenPass.uniforms.amount.value = v; }
	get amount() { return this.sharpenPass.uniforms.amount.value; }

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
		this.composer.render();
	}
}
