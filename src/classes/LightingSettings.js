/*
	LightingSettings.js
	-------------------

	Live knobs for the scene's lighting & look: which HDRI lights / reflects the scene,
	how strong it is, tone mapping, the ambient light, how glossy the plastic globe base is,
	and whether the avatar pictures are unlit.

	Shown in the hidden LightingDebugPanel.vue (?lightdebug in the URL, or the ] key in dev).
	Tweaks are saved to localStorage so they survive a reload; ThreeScene.applyLightingSettings()
	applies them to whichever year is loaded. Once they look right, bake them into LIGHTING_DEFAULTS.
*/

// vue
import { reactive, watch } from 'vue';

// where tweaks are saved between reloads
const STORAGE_KEY = 'lightingSettings_v1';

// the HDRIs in public/assets/hdr/ (the Christmas ones were added 2026-12-20, downsized to 2k)
export const HDRI_OPTIONS = Object.freeze([
	{ file: 'venice_sunset_1k.hdr', label: 'Venice sunset (original)' },
	{ file: 'christmas_photo_studio_01_2k.hdr', label: 'Christmas photo studio 01' },
	{ file: 'christmas_photo_studio_05_2k.hdr', label: 'Christmas photo studio 05' },
	{ file: 'christmas_is_here_2k.hdr', label: 'Christmas is here' },
]);

// tone mapping choices (the numbers are what the sharpen pass's shader uses)
export const TONE_MAPPING_OPTIONS = Object.freeze([
	{ id: 0, label: 'None (original)' },
	{ id: 1, label: 'Linear' },
	{ id: 2, label: 'Reinhard' },
	{ id: 3, label: 'Cineon' },
	{ id: 4, label: 'ACES Filmic' },
]);

// the defaults (also what a fresh visitor gets): Greg's picks from 2026-12-20 (snow lift & AO 2026-12-21).
// Before that the game used venice_sunset_1k, reflections 1, ambient 2, no tone mapping, smoothness 0.8.
export const LIGHTING_DEFAULTS = Object.freeze({
	hdri: 'christmas_is_here_2k.hdr',
	envIntensity: 1.7,		// multiplies every material's reflection strength (the glass keeps its own boost on top)
	ambient: 0.85,			// ambient light intensity
	toneMapping: 4,			// see TONE_MAPPING_OPTIONS (4 = ACES Filmic)
	exposure: 1.5,			// tone mapping exposure (does nothing with 'None')
	baseSmoothness: 0.87,	// plastic globe base: 1 = mirror smooth, 0 = fully rough (roughness = 1 - this)
	avatarsUnlit: true,		// draw the avatar pictures flat, with no lighting or reflections

	// vignette: a darkened edge drawn over the whole view (background + globe), under the UI
	vignetteStrength: 0.4,	// how dark the edges get (0 = off, 1 = solid colour)
	vignetteSize: 0.55,		// where the darkening starts, from the center (0) to the corners (1)
	vignetteSoftness: 0.45,	// how gradual the fade is
	vignetteColor: '#000000',

	// snow lift: extra glow on near-white, low-colour pixels of the materials listed in
	// snowLiftMaterials, so snow reads white without brightening the whole scene. 0 = off.
	snowLift: 0.29,
	snowThreshold: 0,	// how bright (linear 0..1) a pixel must be before it starts getting lifted
	snowMaxSaturation: 1,	// pixels more colourful than this are left alone
	// which materials get snow lift, by Blender material name without the .001 suffix (all years share the list)
	snowLiftMaterials: ['ChimneyTop', 'Crate', 'Misc_Snow', 'Painted', 'PaintedSnow', 'PeachPink', 'Roof', 'Snow', 'SnowyAwning'],

	// experimental screen-space ambient occlusion (darkens creases & contact areas). 0 = off.
	aoStrength: 1,
	aoRadius: 0.4,			// how far around each point it looks for occluders (scene units)
	aoMaxDistance: 0.4,	// ignore occluders further than this in depth (scene units, avoids dark halos)
	// materials AO leaves alone & that don't cast AO (avatar pictures are always skipped too)
	aoSkipMaterials: ['Standees'],
});

// load anything saved earlier
function loadSaved() {
	const out = { ...LIGHTING_DEFAULTS };
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
		Object.keys(out).forEach(k => {
			if (saved[k] !== undefined && typeof saved[k] === typeof LIGHTING_DEFAULTS[k]
				&& Array.isArray(saved[k]) === Array.isArray(LIGHTING_DEFAULTS[k]))
				out[k] = saved[k];
			if (Array.isArray(out[k]))
				out[k] = [...out[k]];
		});
		if (!HDRI_OPTIONS.find(h => h.file === out.hdri))
			out.hdri = LIGHTING_DEFAULTS.hdri;
	} catch (e) { /* bad JSON, use defaults */ }
	return out;
}

// the live settings object
export const lightingSettings = reactive(loadSaved());

// save on every change
watch(lightingSettings, (s) => {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
	} catch (e) { /* private mode etc, ignore */ }
}, { deep: true });

/**
 * Puts all settings back to their defaults
 */
export function resetLightingSettings() {
	Object.entries(LIGHTING_DEFAULTS).forEach(([k, v]) => {
		lightingSettings[k] = Array.isArray(v) ? [...v] : v;
	});
}

/**
 * Blender material name without the ".001" style suffix the exporter adds to duplicates
 * (so "PaintedSnow.003" and "PaintedSnow" are the same entry in the lists above)
 */
export function materialBaseName(name) {
	return (name || '').replace(/\.\d{3}$/, '');
}

// filled in by ThreeScene.applyLightingSettings(): the solid materials in the loaded year,
// for the panel's snow lift / AO material lists (not saved)
export const sceneMaterials = reactive({ names: [] });
