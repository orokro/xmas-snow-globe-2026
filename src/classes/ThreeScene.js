/*
	ThreeScene.js
	-------------

	This file provides the class that will build & manage the Three.js scene.

	This will be instantiated in our main App.vue component & passed to the
	various sub components that need reference to our scene.
*/

// threeJS imports
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// import our custom particle system, aww yiss
import { SnowGlobeParticleSystem } from './SnowGlobeParticleSystem.js';
import { SharpenPass, DEFAULT_SHARPEN } from './SharpenPass.js';
import { AutoResolution, autoResolutionState } from './AutoResolution.js';
import { normalMapSettings } from './NormalMapSettings.js';
import { lightingSettings, sceneMaterials, materialBaseName } from './LightingSettings.js';

// "snow lift": adds glow to near-white, low-saturation pixels of the materials picked in
// LightingSettings.snowLiftMaterials (see LightingSettings.js). The strength/threshold uniforms are
// shared by every patched material; each material also gets its own on/off uniform, so ticking a
// material in the panel doesn't need a shader recompile.
const snowLiftUniforms = {
	uCelBands: { value: 0 },	// cel shading light bands (0 = off), see LightingSettings.celBands
	uSnowLift: { value: 0 },
	uSnowThreshold: { value: 0.45 },
	uSnowMaxSat: { value: 0.25 },

	// "anime" toon shading (Genshin / Honkai style), see LightingSettings.anime*. uAnime 0 = off
	uAnime: { value: 0 },
	uAnimeLightDir: { value: new THREE.Vector3(0.5, 0.8, 0.5).normalize() },	// world space, towards the light
	uAnimeShadowColor: { value: new THREE.Color(0xb47e95) },
	uAnimeShadowStrength: { value: 0.45 },
	uAnimeThreshold: { value: 0.5 },
	uAnimeSoftness: { value: 0.04 },
	uAnimeBrightness: { value: 1 },
	uAnimeRim: { value: 0.35 },
	uAnimeRimWidth: { value: 0.3 },
	uAnimeSpec: { value: 0.25 },
	uAnimeSpecSize: { value: 0.04 },
	uAnimeOcclusion: { value: 0.3 },
};
function patchSnowLift(mat) {
	mat.userData.snowLiftPatched = true;
	mat.userData.snowLiftOn = { value: 0 };
	mat.onBeforeCompile = (shader) => {
		Object.assign(shader.uniforms, snowLiftUniforms, { uSnowOn: mat.userData.snowLiftOn });
		shader.fragmentShader = shader.fragmentShader
			.replace('#include <common>', `#include <common>
				uniform float uSnowLift;
				uniform float uSnowThreshold;
				uniform float uSnowMaxSat;
				uniform float uSnowOn;
				uniform float uCelBands;
				uniform float uAnime;
				uniform vec3 uAnimeLightDir;
				uniform vec3 uAnimeShadowColor;
				uniform float uAnimeShadowStrength;
				uniform float uAnimeThreshold;
				uniform float uAnimeSoftness;
				uniform float uAnimeBrightness;
				uniform float uAnimeRim;
				uniform float uAnimeRimWidth;
				uniform float uAnimeSpec;
				uniform float uAnimeSpecSize;
				uniform float uAnimeOcclusion;`)
			.replace('#include <opaque_fragment>', `
				if (uCelBands > 0.5) {
					// cel shading: how lit this pixel is relative to its own colour, snapped into bands
					float celBase = max(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)), 0.02);
					float celLit = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722)) / celBase;
					float celBand = max(floor(celLit * uCelBands + 0.5), 1.0) / uCelBands;
					outgoingLight = diffuseColor.rgb * celBand;
				}
				if (uAnime > 0.5) {
					// anime toon: flat albedo, one hard light/shadow step (shadows tinted, not just darker),
					// a rim light on the edges facing away from the camera, and a small sharp highlight
					vec3 anN = normalize(normal);
					vec3 anV = normalize(vViewPosition);
					vec3 anL = normalize((viewMatrix * vec4(uAnimeLightDir, 0.0)).xyz);
					float anHalfLambert = dot(anN, anL) * 0.5 + 0.5;
					float anLit = smoothstep(uAnimeThreshold - uAnimeSoftness, uAnimeThreshold + uAnimeSoftness, anHalfLambert);
					// keep the scene's own darkness (inside the base's hole, under things, sun shadows):
					// where the normal lighting was dim, force the shadow side; where it was ~black, stay dark
					float anOrig = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722)) / max(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)), 0.02);
					float anDeep = 1.0;
					if (uAnimeOcclusion > 0.0) {
						anLit *= smoothstep(uAnimeOcclusion * 0.6, uAnimeOcclusion, anOrig);
						anDeep = smoothstep(0.0, uAnimeOcclusion * 0.5, anOrig);
					}
					vec3 anShade = mix(vec3(1.0), uAnimeShadowColor, uAnimeShadowStrength);
					vec3 anCol = diffuseColor.rgb * mix(anShade, vec3(1.0), anLit) * uAnimeBrightness;
					float anRim = smoothstep(1.0 - uAnimeRimWidth, 1.0 - uAnimeRimWidth + 0.08, 1.0 - max(dot(anN, anV), 0.0));
					anCol += diffuseColor.rgb * anRim * uAnimeRim * (0.35 + 0.65 * anLit);
					float anNH = max(dot(anN, normalize(anL + anV)), 0.0);
					anCol += vec3(step(1.0 - uAnimeSpecSize, anNH)) * uAnimeSpec * anLit;
					outgoingLight = anCol * anDeep + totalEmissiveRadiance;
				}
				#include <opaque_fragment>`)
			.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
				if (uSnowLift > 0.0 && uSnowOn > 0.5) {
					float slMax = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b));
					float slMin = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
					float slSat = slMax > 0.0 ? (slMax - slMin) / slMax : 0.0;
					float slLum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
					float slMask = smoothstep(uSnowThreshold, 1.0, slLum) * (1.0 - smoothstep(uSnowMaxSat * 0.5, uSnowMaxSat, slSat));
					totalEmissiveRadiance += diffuseColor.rgb * slMask * uSnowLift;
				}`);
	};
	mat.customProgramCacheKey = () => 'snowLift';
	mat.needsUpdate = true;
}
import { watch } from 'vue';

// make ThreeJS Scene class
export default class ThreeScene {

	/**
	 * Constructs a new ThreeScene object
	 */
	constructor() {

		// this will be set true once the scene is completely ready (it's an async process)
		this.isReady = false;

		// while we're waiting for the scene to be ready, some listeners might be waiting
		// we'll add their callback fns here
		this.readyListeners = [];

		// after we build our scene and imported the GLB/GLTF scene, we'll loop over it's children
		// looking for ones with names that include #<id> or .<class> and store them in these objects
		this.sceneObjectsByID = new Map();
		this.sceneObjectsByClass = new Map();

		// which camera to use
		this.cameraToUse = null;

		// Initialize the base scene (renderer, lights, etc) ONCE
		this.initBaseScene();

		// re-apply the normal map knobs live when the debug panel changes them
		watch(normalMapSettings, () => this.applyNormalMapSettings(), { deep: true });

		// and the lighting knobs (a new HDRI gets loaded, everything else applies straight away)
		watch(() => lightingSettings.hdri, async (hdri) => {
			if (!this.reflectionMap) return;
			await this.loadReflectionMap(hdri);
			this.applyLightingSettings();
		});
		watch(lightingSettings, () => this.applyLightingSettings(), { deep: true });

		// build our ThreeJS scene (this is async b/c stuffs have to load)
		// this.buildThreeScene();

		// start the animation loop
		// this.animate();

	}


	async initBaseScene() {
		// Create Scene, Renderer, Cameras, Lights once
		this.scene = new THREE.Scene();
		this.renderer = new THREE.WebGLRenderer({ alpha: true });
		// render at the screen's real resolution on HiDPI displays (capped at 2x for speed)
		this.fullPixelRatio = Math.min(window.devicePixelRatio || 1, 2);
		this.renderer.setPixelRatio(this.fullPixelRatio);
		this.renderer.setSize(window.innerWidth, window.innerHeight);
		this.renderer.setClearColor(0x000000, 0);

		// the shadow map is only redrawn when something asks for it, see updateShadows()
		this.renderer.shadowMap.autoUpdate = false;
		this.renderer.domElement.addEventListener('webglcontextrestored', () => this.updateShadows());

		// post FX chain (SharpenPass.js): tone mapping, sharpen & the opt-in extras.
		// ?sharpen=N in the URL overrides the panel's sharpen amount
		const sharpenParam = parseFloat(new URLSearchParams(window.location.search).get('sharpen'));
		this.sharpenOverride = isNaN(sharpenParam) ? null : sharpenParam;
		this.sharpen = new SharpenPass(this.renderer, this.scene, null, this.sharpenOverride ?? lightingSettings.sharpen ?? DEFAULT_SHARPEN);

		// ?autores in the URL: lower / raise the render resolution to keep the frame rate up
		this.autoResolution = autoResolutionState.enabled ? new AutoResolution() : null;

		// Cameras
		this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
		const initialZoomScale = 0.75;
		this.camera.position.z = 10 * initialZoomScale;
		this.camera.position.y = 7 * initialZoomScale;
		this.cameraToUse = this.camera;

		this.pullCamera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
		this.pullCamera.position.z = 10;
		this.pullCamera.position.y = 7;

		this.capsuleCamera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
		this.capsuleCamera.position.z = 5;
		this.capsuleCamera.position.y = 0;

		// Controls
		this.controls = new OrbitControls(this.camera, this.renderer.domElement);
		this.controls.target.set(0, 0, 0);
		this.controls.update();

		// Environment & Lights
		await this.loadReflectionMap(lightingSettings.hdri);
		this.setUpLights();
		this.applyLightingSettings();

		// Start loop
		this.animate();
	}


	/**
	 * Loads a specific level's model and sets up the scene
	 */
	async loadLevel(modelFileName) {
		this.isReady = false;

		// 1. Cleanup existing level assets
		if (this.gltfScene) {
			this.scene.remove(this.gltfScene.scene);
			// Optional: Dispose of geometries/materials here if you want to be strict about memory
		}
		if (this.particleSystem) {
			this.scene.remove(this.particleSystem);
			this.particleSystem = null;
		}
		this.sceneObjectsByID.clear();
		this.sceneObjectsByClass.clear();

		// 2. Load new GLTF
		const gltfLoader = new GLTFLoader();
		this.gltfScene = await new Promise((resolve, reject) => {
			gltfLoader.load(`assets/models/${modelFileName}`, resolve, undefined, reject);
		});
		this.scene.add(this.gltfScene.scene);

		// 3. Re-parse and setup
		this.parseSceneObjects();
		this.applyMaterialTweaks(); // Ensure your new model uses the same material names!
		this.buildParticleSystem();

		// 4. Mark ready
		this.autoResolution?.restart();
		this.setSceneReady();
	}


	/**
	 * All the logic specifically for making our ThreeJS scene will live in here
	 *
	 * The rest of this class will be used for tweaking / updating / interacting with the scene, etc.
	 */
	async buildThreeScene() {

		// make a new scene & renderer
		this.scene = new THREE.Scene();
		this.renderer = new THREE.WebGLRenderer({ alpha: true });
		this.renderer.setSize(window.innerWidth, window.innerHeight);
		this.renderer.setClearColor(0x000000, 0); // Set clear color to black with 0 alpha

		// make our main camera
		this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
		const initialZoomScale = 0.75;
		this.camera.position.z = 10 * initialZoomScale;
		this.camera.position.y = 7 * initialZoomScale;

		// initial camera to use
		this.cameraToUse = this.camera;

		// make a camera used for the pull animation zoomin'
		this.pullCamera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
		this.pullCamera.position.z = 10;
		this.pullCamera.position.y = 7;

		// make a camera used specifically for the capsule opening animation
		this.capsuleCamera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
		this.capsuleCamera.position.z = 5;
		this.capsuleCamera.position.y = 0;

		// make a new OrbitControls
		this.controls = new OrbitControls(this.camera, this.renderer.domElement);

		// set orbit rotation to default of 40 degrees on x axis
		this.controls.target.set(0, 0, 0);
		this.controls.update();


		// let's wait for the reflection map to load
		await this.loadReflectionMap();

		// let's load our scene files
		await this.loadSceneAssets();

		// loop over the children of the GLTF scene and store them in our sceneObjectsByID & sceneObjectsByClass
		this.parseSceneObjects();

		// once we've loaded our GLB/GLTF scene, we need to manually update some of the materials
		// to use the reflection map
		this.applyMaterialTweaks();

		// set up the lights in our scene
		this.setUpLights();

		// set our our custom snow particle system
		this.buildParticleSystem();

		// now that scene is entirely built, mark it as ready
		this.setSceneReady();
	}


	/**
	 * Loads our environment reflection map texture
	 *
	 * @param {string} reflectionMapName - [OPTIONAL] the name of the reflection map to load
	 */
	async loadReflectionMap(reflectionMapName='venice_sunset_1k.hdr'){

		// make a new RGBELoader
		const rgbeLoader = new RGBELoader();

		// load the HDR reflection map
		const oldMap = this.reflectionMap;
		const newMap = await new Promise((resolve, reject) => {
			rgbeLoader.load(`assets/hdr/${reflectionMapName}`, resolve, undefined, reject);
		});

		// set the texture mapping so it can be sued as a reflection map
		newMap.mapping = THREE.EquirectangularReflectionMapping;
		this.reflectionMap = newMap;

		// set the reflection map on the scene
		this.scene.environment = this.reflectionMap;

		// when swapping HDRIs (lighting debug panel), point the materials that had the old one at the new one
		if (oldMap && oldMap !== newMap) {
			this.scene.traverse(obj => {
				const mats = obj.material ? (Array.isArray(obj.material) ? obj.material : [obj.material]) : [];
				mats.forEach(m => {
					if (m.envMap === oldMap) {
						m.envMap = newMap;
						m.needsUpdate = true;
					}
				});
			});
			oldMap.dispose();
		}
	}


	/**
	 * Loads the assets for our scene, which mostly should be entirely in one GLB/GLTF file from Blender
	 */
	async loadSceneAssets(){

		// make a new GLTFLoader
		const gltfLoader = new GLTFLoader();

		// load the GLTF scene
		this.gltfScene = await new Promise((resolve, reject) => {
			gltfLoader.load('assets/models/snow_globe_scene.glb', resolve, undefined, reject);
		});

		// add the GLTF scene to our main scene
		this.scene.add(this.gltfScene.scene);
	}


	/**
	 * Builds our custom particle system for the snow globe
	 */
	buildParticleSystem(){

		// get the globe glass object, because we'll use it's center to place the particle system
		const globeGlass = this.$('#GlobeGlass');

		// get the center of the globe glass, in world space
		const globeGlassCenter = new THREE.Vector3();
		globeGlass.getWorldPosition(globeGlassCenter);

		// we should also measure the radius of the globe glass, so we can place the particle system inside it
		const globeGlassSize = new THREE.Box3().setFromObject(globeGlass);
		const globeGlassRadius = globeGlassSize.getSize(new THREE.Vector3()).length() / 3.5;

		// make a new particle system
		// snow flake count (was 2000 before 2026-12-20); ?snow=N in the URL to try other amounts
		const particleCount = parseInt(new URLSearchParams(window.location.search).get('snow')) || 12000;
		this.particleSystem = new SnowGlobeParticleSystem(particleCount, globeGlassRadius, this.camera, this.controls);

		// add the particle system to the scene
		this.scene.add(this.particleSystem);

		// move the particle system to the center of the globe glass
		this.particleSystem.position.copy(globeGlassCenter);
	}


	/**
	 * Loops over the children of the GLTF scene and stores them in our sceneObjectsByID & sceneObjectsByClass
	 */
	parseSceneObjects(){

		/**
		 * Little helper function to recursively parse the scene objects
		 *
		 * @param {THREE.Object3D} sceneObject - object to walk over for children
		 */
		const parseSceneObjects = sceneObject => {

			// loop over the children of the scene object
			sceneObject.children.forEach(child => {

				// a name could have both an ID and a class, like "#foo .class1 .class2"
				const nameToSplit = child.userData.name ? child.userData.name : child.name;
				const nameParts = nameToSplit.split(' ');

				// loop over the name parts
				nameParts.forEach(namePart => {

					// if it starts with a #, it's an ID
					if(namePart.startsWith('#')){
						const id = namePart.substring(1);
						this.sceneObjectsByID.set(id, child);
					}

					// if it starts with a ., it's a class
					else if(namePart.startsWith('.')){
						// strip Blender's duplicate suffix, so ".f_targ.002" still counts as ".f_targ"
						const className = namePart.substring(1).replace(/\.\d{3}$/, '');
						if(!this.sceneObjectsByClass.has(className)){
							this.sceneObjectsByClass.set(className, []);
						}
						this.sceneObjectsByClass.get(className).push(child);
					}
				});

				// recurse on the child
				parseSceneObjects(child);

			});

		};

		// start the recursion
		parseSceneObjects(this.gltfScene.scene);
	}


	/**
	 * Applies some tweaks to specific materials in our scene
	 */
	applyMaterialTweaks(){

		// set the reflection map on the globe base material
		const globeBaseMaterial = this.$('#GlobeBase').children[0].material;
		globeBaseMaterial.envMap = this.reflectionMap;
		globeBaseMaterial.envMapIntensity = 1.0;
		globeBaseMaterial.roughness = 0.2;
		globeBaseMaterial.needsUpdate = true;

		// get the dark interior of the gatcha hole
		const gatchaHoleMaterial = this.$('#GlobeBase').children[1].material;
		gatchaHoleMaterial.envMap = null;
		gatchaHoleMaterial.roughness = 10;
		gatchaHoleMaterial.envMapIntensity = 0;
		// v009's export left this material empty (glTF default = white & metallic), so force it black
		gatchaHoleMaterial.color?.setRGB(0, 0, 0);
		gatchaHoleMaterial.metalness = 0;

		// get the glass material of the globe
		const globeGlassMaterial = this.$('#GlobeGlass').material;
		globeGlassMaterial.envMap = this.reflectionMap;
		globeGlassMaterial.envMapIntensity = 20.0;
		const colorWhite = 0.05;
		globeGlassMaterial.color.r = colorWhite;
		globeGlassMaterial.color.g = colorWhite;
		globeGlassMaterial.color.b = colorWhite;
		globeGlassMaterial.roughness = 0.0;
		globeGlassMaterial.needsUpdate = true;

		// get the windshield material (only some years have one, e.g. the 2025 UFO)
		const windshield = this.$('#WindShield');
		if (windshield) {
			const windshieldMaterial = windshield.material;
			windshieldMaterial.roughness = 0.0;
			windshieldMaterial.envMapIntensity = 1.0;
			windshieldMaterial.opacity = 0.5;
		}

		// cardboard standees (only some years have them, e.g. 2026)
		this.applyStandeeTweaks();

		// scratch normal maps on the glass / base (only some years have them, e.g. 2026)
		this.applyNormalMapSettings();

		// the "Windows" material (backing behind the avatar pictures) uses Blender nodes the glTF
		// exporter can't translate, so it arrives empty, which glTF treats as white & fully metallic
		// (it mirrors the HDRI, so it looks white). In Blender it renders black: make it matte black.
		this.gltfScene.scene.traverse(obj => {
			const mat = obj.isMesh && obj.material;
			if (mat && mat.name === 'Windows' && !mat.map && mat.metalness === 1) {
				mat.color.setRGB(0, 0, 0);
				mat.metalness = 0;
				mat.roughness = 1;
				mat.needsUpdate = true;
			}
		});

		// HDRI strength, tone mapping, base smoothness, unlit avatars, etc.
		this.applyLightingSettings();

		this.render();
	}


	/**
	 * Makes the standees (alpha-cutout PNGs on planes, material "Standees") render as clean cutouts.
	 *
	 * Blender exports them as alphaMode BLEND, which puts them in the transparent pass with
	 * depthWrite off, so they fight with the (also transparent) globe glass and show soft fringes.
	 * Instead we treat them as opaque + alphaTest: pixels below the threshold are discarded, the
	 * rest write depth like any solid object, and the glass then blends over them correctly.
	 * Does nothing for models without a "Standees" material.
	 */
	applyStandeeTweaks(){

		this.gltfScene.scene.traverse(obj => {
			if (!obj.isMesh || !obj.material || obj.material.name !== 'Standees') return;

			const mat = obj.material;
			mat.transparent = false;		// draw in the opaque pass, before the glass
			mat.alphaTest = 0.5;			// hard cutout, no semi-transparent border
			mat.depthWrite = true;
			mat.depthTest = true;
			mat.side = THREE.DoubleSide;
			mat.metalness = 0.0;			// printed cardboard: matte, no shiny env reflections
			mat.roughness = 1.0;
			mat.needsUpdate = true;
		});
	}


	/**
	 * Applies the knobs from LightingSettings.js to the loaded scene (the HDRI itself is loaded by
	 * loadReflectionMap). Safe to call again any time a knob changes.
	 */
	applyLightingSettings(){

		const s = lightingSettings;

		// tone mapping: done in the sharpen pass when it's on, otherwise by the renderer
		const toneMaps = [THREE.NoToneMapping, THREE.LinearToneMapping, THREE.ReinhardToneMapping, THREE.CineonToneMapping, THREE.ACESFilmicToneMapping];
		this.renderer.toneMapping = toneMaps[s.toneMapping] ?? THREE.NoToneMapping;
		this.renderer.toneMappingExposure = s.exposure;
		if (this.sharpen) {
			this.sharpen.setToneMapping(s.toneMapping, s.exposure);
			this.sharpen.setAO(s.aoStrength, s.aoRadius, s.aoMaxDistance);
			this.sharpen.aoPass.skipMaterials = new Set(s.aoSkipMaterials);
			this.sharpen.amount = this.sharpenOverride ?? s.sharpen;
			this.sharpen.setMSAA(s.msaa);
			this.sharpen.setGrade(s.gradeContrast, s.gradeSaturation, s.gradeWarmth, s.gradeBrightness);
			this.sharpen.setBloom(s.bloomStrength, s.bloomRadius, s.bloomThreshold);
			this.sharpen.setInk(s.inkStrength, s.inkThreshold);
			this.sharpen.setDOF(s.dofAperture, s.dofMaxBlur, this.globeCenter, s.dofFocusOffset);
		}

		// snow lift uniforms (shared by every patched material, so this updates them all at once)
		snowLiftUniforms.uCelBands.value = s.celBands;
		const an = snowLiftUniforms;
		an.uAnime.value = s.animeToon ? 1 : 0;
		{
			const az = THREE.MathUtils.degToRad(s.sunAzimuth), el = THREE.MathUtils.degToRad(s.sunElevation);
			an.uAnimeLightDir.value.set(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az));
		}
		an.uAnimeShadowColor.value.set(s.animeShadowColor);
		an.uAnimeShadowStrength.value = s.animeShadowStrength;
		an.uAnimeThreshold.value = s.animeThreshold;
		an.uAnimeSoftness.value = s.animeSoftness;
		an.uAnimeBrightness.value = s.animeBrightness;
		an.uAnimeRim.value = s.animeRim;
		an.uAnimeRimWidth.value = s.animeRimWidth;
		an.uAnimeSpec.value = s.animeSpec;
		an.uAnimeSpecSize.value = s.animeSpecSize;
		an.uAnimeOcclusion.value = s.animeOcclusion;
		snowLiftUniforms.uSnowLift.value = s.snowLift;
		snowLiftUniforms.uSnowThreshold.value = s.snowThreshold;
		snowLiftUniforms.uSnowMaxSat.value = s.snowMaxSaturation;

		if (this.ambientLight)
			this.ambientLight.intensity = s.ambient;

		if (!this.gltfScene) return;

		this.applySunAndGlass(s);
		this.applyAnimeOutlines(s);

		// plastic globe base smoothness
		const baseMat = this.$('#GlobeBase')?.children?.[0]?.material;
		if (baseMat)
			baseMat.roughness = 1 - s.baseSmoothness;

		const snowSet = new Set(s.snowLiftMaterials);
		const names = new Set();

		this.gltfScene.scene.traverse(obj => {
			if (!obj.isMesh || !obj.material || obj.userData.isOutline) return;

			// reflection strength: scale each material's own strength (remember it the first time)
			const mat = obj.userData.litMaterial || obj.material;

			// snow lift: patch every lit, solid material once (the glass & cutouts are skipped)
			if (mat.isMeshStandardMaterial && !mat.transparent && !(mat.transmission > 0)) {
				if (!mat.userData.snowLiftPatched)
					patchSnowLift(mat);
				mat.userData.snowLiftOn.value = snowSet.has(materialBaseName(mat.name)) ? 1 : 0;
				if (!/^avatar/i.test(mat.name))
					names.add(materialBaseName(mat.name));
			}
			if (mat.userData.baseEnvIntensity === undefined)
				mat.userData.baseEnvIntensity = mat.envMapIntensity ?? 1;
			if (!mat.userData.skipEnvKnob)
				mat.envMapIntensity = mat.userData.baseEnvIntensity * s.envIntensity;

			// avatar pictures: swap to an unlit material showing the same picture, or back
			if (/^avatar/i.test(mat.name)) {
				if (s.avatarsUnlit && !obj.userData.litMaterial) {
					obj.userData.litMaterial = obj.material;
					obj.material = new THREE.MeshBasicMaterial({ map: mat.map, side: mat.side, name: mat.name });
				}
				else if (!s.avatarsUnlit && obj.userData.litMaterial) {
					obj.material.dispose();
					obj.material = obj.userData.litMaterial;
					delete obj.userData.litMaterial;
				}
			}
		});

		// for the panel's material lists (snow lift / no AO)
		sceneMaterials.names = [...names].sort((a, b) => a.localeCompare(b));
	}


	/**
	 * Anime style outlines ("inverted hull"): every solid mesh gets a child copy that's pushed out
	 * along its normals and drawn back faces only, in a darkened tint of the mesh's own colour/texture.
	 * Built the first time they're needed for each year's model; hidden (no cost) when switched off.
	 */
	applyAnimeOutlines(s){

		const want = s.animeToon && s.animeOutline > 0;
		if (!this.animeOutlineUniforms) {
			this.animeOutlineUniforms = {
				uWidth: { value: 1 },
				uDarken: { value: 0.45 },
			};
		}
		this.animeOutlineUniforms.uWidth.value = s.animeOutline;
		this.animeOutlineUniforms.uDarken.value = s.animeOutlineDarken;

		if (want && this._outlinesFor !== this.gltfScene) {
			this._outlinesFor = this.gltfScene;
			const cache = new Map();
			const meshes = [];
			// the gacha capsule hides just behind the hole's black surface; a fattened copy would poke through
			const noOutline = new Set();
			this.$('#Capsule')?.traverse(o => noOutline.add(o));
			this.gltfScene.scene.traverse(obj => {
				if (noOutline.has(obj)) return;
				if (!obj.isMesh || !obj.material || obj.userData.isOutline || Array.isArray(obj.material)) return;
				const m = obj.userData.litMaterial || obj.material;
				if (m.transparent || m.alphaTest > 0 || /^avatar/i.test(m.name) || m.name === 'Glass') return;
				if (!obj.geometry?.attributes?.normal) return;
				meshes.push(obj);
			});
			meshes.forEach(obj => {
				const m = obj.userData.litMaterial || obj.material;
				let om = cache.get(m);
				if (!om) {
					om = new THREE.ShaderMaterial({
						uniforms: {
							...this.animeOutlineUniforms,
							map: { value: m.map || null },
							useMap: { value: m.map ? 1 : 0 },
							color: { value: (m.color || new THREE.Color(1, 1, 1)).clone() },
						},
						vertexShader: /* glsl */`
							uniform float uWidth;
							varying vec2 vUv;
							void main() {
								vUv = uv;
								vec4 mv = modelViewMatrix * vec4(position, 1.0);
								vec3 n = normalize(normalMatrix * normal);
								// roughly constant thickness on screen
								mv.xyz += n * uWidth * 0.0018 * max(-mv.z, 0.1);
								gl_Position = projectionMatrix * mv;
							}
						`,
						fragmentShader: /* glsl */`
							uniform sampler2D map;
							uniform float useMap;
							uniform vec3 color;
							uniform float uDarken;
							varying vec2 vUv;
							void main() {
								vec3 c = color;
								if (useMap > 0.5) c *= texture2D(map, vUv).rgb;
								gl_FragColor = vec4(c * uDarken, 1.0);
							}
						`,
						side: THREE.BackSide,
					});
					cache.set(m, om);
				}
				const outline = new THREE.Mesh(obj.geometry, om);
				outline.userData.isOutline = true;
				outline.userData.forScene = this.gltfScene;
				outline.castShadow = false;
				outline.receiveShadow = false;
				outline.raycast = () => {};		// never block clicks on cats etc
				obj.add(outline);
				(this.animeOutlines = this.animeOutlines || []).push(outline);
			});
		}

		// show/hide (drop any from a previous year's model)
		this.animeOutlines = (this.animeOutlines || []).filter(o => {
			const alive = o.parent && o.userData.forScene === this.gltfScene;
			if (!alive) o.removeFromParent();
			else o.visible = want;
			return alive;
		});
	}


	/**
	 * The opt-in sun (directional light + soft shadows) and the globe glass knobs
	 * (see LightingSettings.js). With the sun at 0 there's no light and shadow maps are switched off.
	 */
	applySunAndGlass(s){

		// centre & size of the globe (used for the sun, its shadow box and depth of field focus)
		const glass = this.$('#GlobeGlass');
		if (glass && this._globeFor !== this.gltfScene) {
			this._globeFor = this.gltfScene;
			const box = new THREE.Box3().setFromObject(glass);
			this.globeCenter = box.getCenter(new THREE.Vector3());
			this.globeRadius = box.getSize(new THREE.Vector3()).length() / 2;
			if (this.sharpen) this.sharpen.dofPass.focusPoint.copy(this.globeCenter);

			// which meshes cast / receive shadows (never the glass, capsule or other see-through bits)
			this.gltfScene.scene.traverse(obj => {
				if (!obj.isMesh || !obj.material) return;
				const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
				const seeThrough = mats.some(m => m.transparent) || obj === glass || obj.userData?.name === '#Capsule';
				obj.castShadow = !seeThrough;
				obj.receiveShadow = !seeThrough;
			});
		}
		const center = this.globeCenter || new THREE.Vector3();
		const radius = this.globeRadius || 1.5;

		// --- sun ---
		const sunOn = s.sunStrength > 0;
		if (sunOn && !this.sunLight) {
			this.sunLight = new THREE.DirectionalLight(0xffffff, 0);
			this.sunLight.castShadow = true;
			this.sunLight.shadow.mapSize.set(2048, 2048);
			this.sunLight.shadow.bias = -0.0005;
			this.sunLight.shadow.normalBias = 0.01;
			this.scene.add(this.sunLight, this.sunLight.target);
		}
		if (this.sunLight) {
			this.sunLight.visible = sunOn;
			this.sunLight.intensity = s.sunStrength;
			this.sunLight.color.set(s.sunColor);
			const az = THREE.MathUtils.degToRad(s.sunAzimuth), el = THREE.MathUtils.degToRad(s.sunElevation);
			const dist = radius * 3;
			this.sunLight.position.set(
				center.x + Math.cos(el) * Math.sin(az) * dist,
				center.y + Math.sin(el) * dist,
				center.z + Math.cos(el) * Math.cos(az) * dist);
			this.sunLight.target.position.copy(center);
			const cam = this.sunLight.shadow.camera;
			cam.left = cam.bottom = -radius;
			cam.right = cam.top = radius;
			cam.near = 0.1;
			cam.far = dist + radius * 2;
			cam.updateProjectionMatrix();
			this.sunLight.shadow.radius = s.shadowSoftness;
		}
		if (this.renderer.shadowMap.enabled !== sunOn) {
			this.renderer.shadowMap.enabled = sunOn;
			this.renderer.shadowMap.type = THREE.PCFShadowMap;	// PCF so shadowSoftness (radius) works
			this.scene.traverse(obj => {
				const mats = obj.material ? (Array.isArray(obj.material) ? obj.material : [obj.material]) : [];
				mats.forEach(m => m.needsUpdate = true);
			});
		}

		// runs for every newly loaded year and every settings change
		this.updateShadows();

		// --- glass ---
		if (!glass) return;
		if (!glass.userData.standardGlass)
			glass.userData.standardGlass = glass.material;
		const std = glass.userData.standardGlass;

		if (s.glassRefraction) {
			if (!glass.userData.physicalGlass) {
				// real refraction: same look, but light passes through (three renders the scene behind it into a texture)
				const phys = new THREE.MeshPhysicalMaterial({
					name: std.name,
					color: 0xffffff,
					metalness: 0,
					roughness: 0,
					transmission: 1,
					envMap: std.envMap,
					normalMap: std.normalMap,
					normalScale: std.normalScale.clone(),
				});
				phys.userData.normalMapOriginalScale = std.userData.normalMapOriginalScale;
				// the standard glass needs a big reflection boost (it's nearly black & 17% opaque);
				// physical glass gets its reflections from fresnel, so it starts at a normal strength
				phys.userData.baseEnvIntensity = 1;
				glass.userData.physicalGlass = phys;
			}
			const phys = glass.userData.physicalGlass;
			phys.envMap = std.envMap;
			phys.thickness = s.glassThickness;
			phys.ior = s.glassIOR;
			glass.material = phys;
		}
		else {
			glass.material = std;
		}

		// glass reflections on top of the general Reflections knob
		const gm = glass.material;
		if (gm.userData.baseEnvIntensity === undefined)
			gm.userData.baseEnvIntensity = gm.envMapIntensity ?? 1;
		gm.envMapIntensity = gm.userData.baseEnvIntensity * s.envIntensity * s.glassReflections;
		gm.userData.skipEnvKnob = true;
	}


	/**
	 * Redraws the sun's shadow map on the next render, after which it's kept until this is called again.
	 *
	 * The scene is mostly still, and the post FX chain renders it several times per frame, so redrawing
	 * the shadows every time was a lot of wasted draw calls. Call this whenever something solid moves,
	 * changes shape, appears or hides (every frame while it's animating), or its shadow won't follow.
	 * The snow and glass don't cast shadows, and moving the camera doesn't affect them.
	 */
	updateShadows(){
		this.renderer.shadowMap.needsUpdate = true;
	}


	/**
	 * Applies the knobs from NormalMapSettings.js (strength, repeat, offset, rotation) to the
	 * scratch normal maps on the globe glass and the globe base.
	 *
	 * The glTF loader can hand both materials the same texture object (they use the same image),
	 * so each material gets its own clone first, letting the two be tuned separately.
	 * Does nothing for models whose glass / base have no normal map.
	 */
	applyNormalMapSettings(){

		if (!this.gltfScene) return;

		const targets = {
			glass: this.$('#GlobeGlass')?.material,
			base: this.$('#GlobeBase')?.children?.[0]?.material,
		};

		Object.entries(targets).forEach(([key, mat]) => {
			if (!mat || !mat.normalMap) return;

			// first time: own copy of the texture, and remember the exported strength
			if (!mat.userData.normalMapOriginalScale) {
				mat.normalMap = mat.normalMap.clone();
				mat.normalMap.needsUpdate = true;
				mat.userData.normalMapOriginalScale = mat.normalScale.clone();
				mat.needsUpdate = true;
			}

			const k = normalMapSettings[key];
			const tex = mat.normalMap;
			mat.normalScale.copy(mat.userData.normalMapOriginalScale).multiplyScalar(k.strength);
			tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
			tex.center.set(0.5, 0.5);
			tex.repeat.set(k.repeatX, k.repeatY);
			tex.offset.set(k.offsetX, k.offsetY);
			tex.rotation = THREE.MathUtils.degToRad(k.rotation);
		});
	}


	/**
	 * Helper method to get a scene object by ID or class
	 *
	 * @param {string} selector - a string that has either '#<id>' or '.<class>'
	 * @returns {THREE.Object3D|null} - the object with our sceneObjectsByID or sceneObjectsByClass maps
	 */
	$(selector){

		// take a string that has either '#<id>' or '.<class>' and use it to find the object
		// with our sceneObjectsByID or sceneObjectsByClass maps
		if(selector.startsWith('#')){
			const id = selector.substring(1);
			return this.sceneObjectsByID.get(id);
		}
		else if(selector.startsWith('.')){
			const className = selector.substring(1);
			return this.sceneObjectsByClass.get(className);
		}
		else{
			return null;
		}
	}



	/**
	 * Sets up the lights in our scene
	 */
	setUpLights(){

		// make a new ambient light
		this.ambientLight = new THREE.AmbientLight(0xffffff, lightingSettings.ambient);
		this.scene.add(this.ambientLight);

	}


	/**
	 * Function for debug, to print out all the ids and class names we found in the scene
	 * (this is just for debugging, not used in the actual app)
	 *
	 * @param {boolean} [printObject=false] - whether to print the object itself
	 */
	printObjects(printObject=false){

		console.log('Objects by ID:');
		this.sceneObjectsByID.forEach((value, key) => {
			if(printObject==false)
				console.log(`#${key}`);
			else
				console.log(`#${key}`, value);
		});

		console.log('Objects by Class:');
		this.sceneObjectsByClass.forEach((value, key) => {
			if(printObject==false)
				console.log(`.${key}`);
			else
				console.log(`.${key}`, value);
		});
	}


	/**
	 * This public method allows our scene to be mounted.
	 *
	 * This will be called by the Vue component, ThreeScene.vue, once it's mounted
	 * and has a reference to the DOM element where we want to mount our scene.
	 *
	 * Note: one side-effect we'll have is also starting a resize observer here,
	 * so we can resize the ThreeJS renderer when the window is resized.
	 *
	 * @param {HTMLElement} targetEl - the place to mount our scene, see comment above
	 */
	mountSceneToDOM(targetEl) {

		// this depends on the renderer being ready, so we'll wait for that
		this.ifOrWhenSceneIsReady(() => {

			// save reference to the container element
			this.renderContainer = targetEl;

			// mount the scene to a specific DOM element
			targetEl.appendChild(this.renderer.domElement);

			// build a resize observer to resize the renderer when the window is resized
			this.buildResizeObserver(targetEl);
		});
	}


	/**
	 *
	 * @param {HTMLElement} targetEl - the element we want to watch for resizes
	 */
	buildResizeObserver(targetEl) {

		// make a new ResizeObserver
		this.resizeObserver = new ResizeObserver(entries => {
			for (let entry of entries) {
				const cr = entry.contentRect;
				this.renderer.setSize(cr.width, cr.height);
				if (this.sharpen)
					this.sharpen.setSize(cr.width, cr.height);
				this.camera.aspect = cr.width / cr.height;
				this.camera.updateProjectionMatrix();
				this.render();

				 // update our other two cameras
				this.pullCamera.aspect = cr.width / cr.height;
				this.pullCamera.updateProjectionMatrix();
				this.capsuleCamera.aspect = cr.width / cr.height;
				this.capsuleCamera.updateProjectionMatrix();
			}
		});

		// observe the target element
		this.resizeObserver.observe(targetEl);
	}


	/**
	 * Either runs the FN immediately if scene is already ready, or will do so when it is ready
	 *
	 * @param {Function} doFN - call back function to run when the scene is ready
	 */
	ifOrWhenSceneIsReady(doFN){

		// if the scene is ready, just call the function
		if(this.isReady){
			doFN();
		}

		// otherwise, add the function to the readyListeners array
		else{
			this.readyListeners.push(doFN);
		}
	}


	/**
	 * This method will be called when the scene is ready.
	 *
	 * It will mark the scene as ready, and then call all the functions in the readyListeners
	 */
	setSceneReady(){

		// mark the scene as ready
		this.isReady = true;

		// call all the functions in the readyListeners array
		this.readyListeners.forEach(fn => fn());
	}


	/**
	 * This method will animate our scene.
	 *
	 * It's called recursively by itself, and uses requestAnimationFrame to do so.
	 *
	 * This is where we can update our scene, move things around, etc.
	 */
	animate() {
		requestAnimationFrame(() => this.animate());
		if(this.particleSystem)
			this.particleSystem.update();
		this.updateAutoResolution();
		this.render();
	}


	/**
	 * With ?autores in the URL: applies a new render resolution when AutoResolution.js asks for one.
	 * Runs right before a render, because resizing blanks the canvas.
	 */
	updateAutoResolution() {
		if (!this.autoResolution || !this.isReady) return;
		const scale = this.autoResolution.update(performance.now());
		if (scale === null) return;
		const size = this.renderer.getSize(new THREE.Vector2());
		this.renderer.setPixelRatio(this.fullPixelRatio * scale);
		this.sharpen.setSize(size.x, size.y);
	}


	setCamera(camera){
		this.cameraToUse = camera;
	}


	/**
	 * This method will render our scene.
	 *
	 * It's called when we want to render the scene, but not animate it.
	 */
	render(){

		// optional camera shake (the 2026 pull rumble): applied just for this render, then undone,
		// so it works on top of whatever else is moving the camera. The hook returns false when it's done.
		const cam = this.cameraToUse;
		let shaken = false;
		if (this.cameraShake) {
			this._shakeSavedPos = (this._shakeSavedPos || cam.position.clone()).copy(cam.position);
			this._shakeSavedQuat = (this._shakeSavedQuat || cam.quaternion.clone()).copy(cam.quaternion);
			if (this.cameraShake(cam) === false)
				this.cameraShake = null;
			else
				shaken = true;
		}

		if (this.sharpen)
			this.sharpen.render(this.scene, cam);
		else
			this.renderer.render(this.scene, cam);

		if (shaken) {
			cam.position.copy(this._shakeSavedPos);
			cam.quaternion.copy(this._shakeSavedQuat);
		}
	}

}
