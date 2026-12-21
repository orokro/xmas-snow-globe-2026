/*
	SharpenPass.js
	--------------

	The snow globe's post FX chain (an EffectComposer):

		scene render (optional MSAA)
		-> ambient occlusion        (AOPass.js, opt-in)
		-> depth of field           (DOFPass.js, opt-in)
		-> bloom                    (three's UnrealBloomPass, opt-in; only builds the glow texture)
		-> final pass (this file's shader): tone mapping, colour grade, linear -> sRGB, bloom glow,
		   cel "ink" outlines (opt-in) and a small sharpen filter -> screen

	Every opt-in pass is disabled (skipped by the composer, so it costs nothing) until its knob is
	turned up in LightingSettings.js (?lightdebug panel). The final pass always runs.

	The canvas is transparent (the CSS background shows through the glass), so the buffers hold
	premultiplied colour. The final pass un-premultiplies before tone mapping / sRGB and premultiplies
	again after, otherwise the see-through glass comes out much brighter than with a direct render.
	The sharpen treats empty neighbouring pixels as the same colour as the centre pixel, so object
	silhouettes don't get a bright outline (they did before 2026-12-21).

	Tone mapping (three.js skips it when rendering into a buffer): 0 none, 1 linear, 2 reinhard,
	3 cineon, 4 ACES filmic (same maths as three.js r157), 5 AgX (Blender 4's default "view transform",
	ported from three.js r160).
*/

// threeJS imports
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { AOPass } from './AOPass.js';
import { DOFPass } from './DOFPass.js';

// default strength of the sharpen filter (0 = off)
export const DEFAULT_SHARPEN = 0.35;

const FinalShader = {

	uniforms: {
		tDiffuse: { value: null },
		texel: { value: new THREE.Vector2(1 / 1024, 1 / 1024) },
		amount: { value: DEFAULT_SHARPEN },
		uToneMapping: { value: 0 },
		uExposure: { value: 1 },

		// colour grade (uGrade = 0 skips it)
		uGrade: { value: 0 },
		uContrast: { value: 1 },
		uSaturation: { value: 1 },
		uWarmth: { value: 0 },
		uBrightness: { value: 0 },

		// bloom glow texture (uBloom = 0 skips it)
		tBloom: { value: null },
		uBloom: { value: 0 },

		// cel shading ink outlines (uInk = 0 skips them)
		uInk: { value: 0 },
		uInkThreshold: { value: 0.15 },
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
		uniform float uGrade;
		uniform float uContrast;
		uniform float uSaturation;
		uniform float uWarmth;
		uniform float uBrightness;
		uniform sampler2D tBloom;
		uniform float uBloom;
		uniform float uInk;
		uniform float uInkThreshold;
		varying vec2 vUv;

		vec3 sg_RRTAndODTFit(vec3 v) {
			vec3 a = v * (v + 0.0245786) - 0.000090537;
			vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
			return a / b;
		}

		// AgX (three.js r160's port of Blender's AgX)
		vec3 sg_agxContrast(vec3 x) {
			vec3 x2 = x * x;
			vec3 x4 = x2 * x2;
			return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
		}
		vec3 sg_agx(vec3 color) {
			const mat3 toRec2020 = mat3(vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
			const mat3 fromRec2020 = mat3(vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
			const mat3 inset = mat3(vec3(0.856627153315983, 0.137318972929847, 0.11189821299995), vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903), vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
			const mat3 outset = mat3(vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826), vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294), vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
			const float minEv = -12.47393;
			const float maxEv = 4.026069;
			color = inset * (toRec2020 * color);
			color = max(color, 1e-10);
			color = clamp((log2(color) - minEv) / (maxEv - minEv), 0.0, 1.0);
			color = sg_agxContrast(color);
			color = outset * color;
			color = pow(max(vec3(0.0), color), vec3(2.2));
			return clamp(fromRec2020 * color, 0.0, 1.0);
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
			if (uToneMapping == 5) return sg_agx(c * uExposure);
			return c;
		}

		vec3 sg_srgb(vec3 c) {
			return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
		}

		// premultiplied linear -> tone mapped, graded, STRAIGHT (not premultiplied) sRGB + alpha
		vec4 toSRGB(vec4 p) {
			if (p.a <= 0.0001) return vec4(0.0);
			vec3 c = clamp(sg_toneMap(p.rgb / p.a), 0.0, 1.0);
			c = sg_srgb(c);
			if (uGrade > 0.5) {
				c = (c - 0.5) * uContrast + 0.5 + uBrightness;
				float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
				c = mix(vec3(l), c, uSaturation);
				c *= vec3(1.0 + uWarmth * 0.12, 1.0 + uWarmth * 0.02, 1.0 - uWarmth * 0.12);
				c = clamp(c, 0.0, 1.0);
			}
			return vec4(c, p.a);
		}

		void main() {
			vec4 c = toSRGB(texture2D(tDiffuse, vUv));
			vec4 n = toSRGB(texture2D(tDiffuse, vUv + vec2(0.0, texel.y)));
			vec4 s = toSRGB(texture2D(tDiffuse, vUv - vec2(0.0, texel.y)));
			vec4 e = toSRGB(texture2D(tDiffuse, vUv + vec2(texel.x, 0.0)));
			vec4 w = toSRGB(texture2D(tDiffuse, vUv - vec2(texel.x, 0.0)));

			// empty / see-through neighbours count as the centre's colour, so silhouettes don't get a halo
			vec3 nn = mix(c.rgb, n.rgb, n.a);
			vec3 ss = mix(c.rgb, s.rgb, s.a);
			vec3 ee = mix(c.rgb, e.rgb, e.a);
			vec3 ww = mix(c.rgb, w.rgb, w.a);

			vec3 rgb = clamp(c.rgb * (1.0 + 4.0 * amount) - (nn + ss + ee + ww) * amount, 0.0, 1.0);
			float alpha = c.a;

			// cel shading ink: darken where colour (or coverage) changes sharply
			if (uInk > 0.0) {
				const vec3 L = vec3(0.2126, 0.7152, 0.0722);
				float gx = dot(e.rgb * e.a - w.rgb * w.a, L) + (e.a - w.a);
				float gy = dot(n.rgb * n.a - s.rgb * s.a, L) + (n.a - s.a);
				float edge = smoothstep(uInkThreshold, uInkThreshold * 2.0, length(vec2(gx, gy)));
				rgb *= 1.0 - edge * uInk;
				alpha = max(alpha, edge * uInk * max(max(n.a, s.a), max(e.a, w.a)));
			}

			vec3 outRgb = rgb * alpha;

			// bloom: added on top as light (premultiplied, so it also glows over the CSS background)
			if (uBloom > 0.5) {
				vec3 glow = texture2D(tBloom, vUv).rgb * uExposure;
				outRgb += sg_srgb(clamp(vec3(1.0) - exp(-glow), 0.0, 1.0));
			}

			gl_FragColor = vec4(outRgb, alpha);
		}
	`,
};


/**
 * Wraps the EffectComposer (see the top of the file)
 */
export class SharpenPass {

	constructor(renderer, scene, camera, amount = DEFAULT_SHARPEN) {

		this.renderer = renderer;
		this.composer = new EffectComposer(renderer);
		const cam = camera || new THREE.PerspectiveCamera();

		this.renderPass = new RenderPass(scene, cam);
		this.composer.addPass(this.renderPass);

		const size = renderer.getDrawingBufferSize(new THREE.Vector2());

		// optional ambient occlusion, see AOPass.js
		this.aoPass = new AOPass(scene, cam, size.x, size.y);
		this.aoPass.enabled = false;
		this.composer.addPass(this.aoPass);

		// optional depth of field, see DOFPass.js
		this.dofPass = new DOFPass(scene, cam);
		this.dofPass.enabled = false;
		this.composer.addPass(this.dofPass);

		// optional bloom: UnrealBloomPass builds the glow, the final pass adds it (its own blend step is
		// switched off, since it doesn't cope with the transparent canvas / our tone mapping)
		this.bloomPass = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.5, 0.4, 0.9);
		this.bloomPass.blendMaterial.colorWrite = false;
		this.bloomPass.blendMaterial.depthWrite = false;
		this.bloomPass.enabled = false;
		this.composer.addPass(this.bloomPass);

		this.finalPass = new ShaderPass(FinalShader);
		this.finalPass.uniforms.amount.value = amount;
		this.finalPass.uniforms.tBloom.value = this.bloomPass.renderTargetsHorizontal[0].texture;
		this.finalPass.material.toneMapped = false;	// we tone map ourselves, don't let three.js inject its own
		this.composer.addPass(this.finalPass);

		// old name, still used in a few places
		this.sharpenPass = this.finalPass;

		this.msaa = 0;
		this.updateTexel();
	}

	// strength of the sharpen filter
	set amount(v) { this.finalPass.uniforms.amount.value = v; }
	get amount() { return this.finalPass.uniforms.amount.value; }

	// multisample anti-aliasing for the scene render: 0 (off), 2, 4 or 8
	setMSAA(samples) {
		samples = samples | 0;
		if (samples === this.msaa) return;
		this.msaa = samples;
		[this.composer.renderTarget1, this.composer.renderTarget2].forEach(rt => {
			rt.samples = samples;
			rt.dispose();	// re-created with the new sample count on next use
		});
	}

	// ambient occlusion knobs (strength 0 = off)
	setAO(strength, radius, maxDistance) {
		this.aoPass.enabled = strength > 0;
		this.aoPass.strength = strength;
		this.aoPass.radius = radius;
		this.aoPass.maxDistanceUnits = maxDistance;
	}

	// depth of field (aperture 0 = off); focusPoint is world space, offset in scene units (+ = nearer)
	setDOF(aperture, maxBlur, focusPoint, focusOffset) {
		this.dofPass.enabled = aperture > 0;
		this.dofPass.uniforms.aperture.value = aperture;
		this.dofPass.uniforms.maxblur.value = maxBlur;
		if (focusPoint) this.dofPass.focusPoint.copy(focusPoint);
		this.dofPass.focusOffset = focusOffset;
	}

	// bloom (strength 0 = off)
	setBloom(strength, radius, threshold) {
		this.bloomPass.enabled = strength > 0;
		this.bloomPass.strength = strength;
		this.bloomPass.radius = radius;
		this.bloomPass.threshold = threshold;
		this.finalPass.uniforms.uBloom.value = strength > 0 ? 1 : 0;
	}

	// colour grade (all neutral = skipped)
	setGrade(contrast, saturation, warmth, brightness) {
		const u = this.finalPass.uniforms;
		u.uContrast.value = contrast;
		u.uSaturation.value = saturation;
		u.uWarmth.value = warmth;
		u.uBrightness.value = brightness;
		u.uGrade.value = (contrast !== 1 || saturation !== 1 || warmth !== 0 || brightness !== 0) ? 1 : 0;
	}

	// cel shading ink outlines (strength 0 = off)
	setInk(strength, threshold) {
		this.finalPass.uniforms.uInk.value = strength;
		this.finalPass.uniforms.uInkThreshold.value = threshold;
	}

	// tone mapping mode (see the shader) & exposure
	setToneMapping(mode, exposure) {
		this.finalPass.uniforms.uToneMapping.value = mode;
		this.finalPass.uniforms.uExposure.value = exposure;
	}

	// keep the composer in step with the renderer's size (call after renderer.setSize)
	setSize(width, height) {
		this.composer.setPixelRatio(this.renderer.getPixelRatio());
		this.composer.setSize(width, height);
		this.finalPass.uniforms.tBloom.value = this.bloomPass.renderTargetsHorizontal[0].texture;
		this.updateTexel();
	}

	updateTexel() {
		const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
		this.finalPass.uniforms.texel.value.set(1 / size.x, 1 / size.y);
	}

	render(scene, camera) {
		this.renderPass.scene = scene;
		this.renderPass.camera = camera;
		this.aoPass.scene = scene;
		this.aoPass.camera = camera;
		this.dofPass.scene = scene;
		this.dofPass.camera = camera;
		this.composer.render();
	}
}
