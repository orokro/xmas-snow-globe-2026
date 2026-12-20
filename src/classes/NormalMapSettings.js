/*
	NormalMapSettings.js
	--------------------

	Live knobs for the scratch normal maps on the globe glass and the globe base.

	Shown in the hidden NormalMapDebugPanel.vue (?normaldebug in the URL, or the \ key in dev).
	Tweaks are saved to localStorage so they survive a reload; ThreeScene.applyNormalMapSettings()
	applies them to whichever year is loaded (years without a normal map are left alone).

	Once the values look right, bake them into NORMAL_MAP_DEFAULTS below.
*/

// vue
import { reactive, watch } from 'vue';

// where tweaks are saved between reloads
const STORAGE_KEY = 'normalMapSettings_v1';

// one set of knobs per material
function knobs(strength) {
	return {
		strength,		// multiplies the normal strength exported from Blender (0 = flat)
		repeatX: 1,		// texture repeats across U (on top of the model's own UVs)
		repeatY: 1,		// texture repeats across V
		offsetX: 0,		// slide along U (texture widths)
		offsetY: 0,		// slide along V
		rotation: 0,	// degrees, around the texture's center
	};
}

// the defaults (also what a fresh visitor gets)
export const NORMAL_MAP_DEFAULTS = Object.freeze({
	glass: Object.freeze(knobs(1)),
	base: Object.freeze(knobs(4)),
});

// load anything saved earlier
function loadSaved() {
	const out = { glass: { ...NORMAL_MAP_DEFAULTS.glass }, base: { ...NORMAL_MAP_DEFAULTS.base } };
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
		['glass', 'base'].forEach(m => {
			Object.keys(out[m]).forEach(k => {
				if (typeof saved?.[m]?.[k] === 'number')
					out[m][k] = saved[m][k];
			});
		});
	} catch (e) { /* bad JSON, use defaults */ }
	return out;
}

// the live settings object
export const normalMapSettings = reactive(loadSaved());

// save on every change
watch(normalMapSettings, (s) => {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
	} catch (e) { /* private mode etc, ignore */ }
}, { deep: true });

/**
 * Puts all settings back to their defaults
 */
export function resetNormalMapSettings() {
	Object.assign(normalMapSettings.glass, NORMAL_MAP_DEFAULTS.glass);
	Object.assign(normalMapSettings.base, NORMAL_MAP_DEFAULTS.base);
}
