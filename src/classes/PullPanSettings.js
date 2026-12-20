/*
	PullPanSettings.js
	------------------

	Tunable settings for the 2026 "pan" pull camera (see PullPanAnimator.js).

	These are shared between the animator and the hidden debug panel
	(PullDebugPanel.vue). Tweaks made in the panel are saved to localStorage
	so they survive a reload; "Reset" in the panel puts the defaults back.
*/

// vue
import { reactive, watch } from 'vue';

// where tweaks are saved between reloads
const STORAGE_KEY = 'pullPanSettings_v1';

// the defaults (also what a fresh visitor gets)
export const PULL_PAN_DEFAULTS = Object.freeze({

	// how mode 1 is planned:
	//   'speed' - pans move at `cameraSpeed`, the planner decides how many fit
	//   'count' - always do `panCount` mode 1 pans, speed is solved to fit the budget
	mode1Strategy: 'speed',

	// number of mode 1 pans when mode1Strategy is 'count'
	panCount: 2,

	// camera travel speed in world units per second (mode 1 in 'speed' strategy, and mode 2's nominal speed)
	cameraSpeed: 3.8,

	// how much camera speed is scaled by distance from the globe (0 = plain world units,
	// 1 = even on-screen speed: slower up close inside the glass, faster far out)
	distanceScaling: 1,

	// how far mode 2 may run faster/slower than cameraSpeed to land on time, as a fraction (0.3 = ±30%)
	mode2Wiggle: 0.3,

	// peak zoom-out distance mid-pan, in globe radii from the globe's center
	peakZoom: 2.6,

	// how much the camera turns to face the globe's center at the peak of a pan (0 = never, 1 = fully)
	centerBias: 1,

	// random roll (degrees) given to every look pose, like the old zooms' ±7° roll
	rollJitter: 7,

	// when the rumble starts, as a fraction of mode 2 (i.e. of the way to the capsule appearing)
	rumbleStart: 0.63,

	// when the rumble ends, in seconds relative to the ding (negative = before it).
	// The rumble ramps 0 -> max -> 0 between start and end, so it keeps going while the capsule comes out.
	rumbleEnd: 0.2,

	// peak rumble intensity, reached half way between start and end (1 = default strength)
	rumbleIntensity: 1,

	// how hard the rumble stirs up the snow (per frame, scaled by the rumble's strength; 0 = off)
	snowStir: 0.04,

	// the song time (s) of the 'ding' the capsule opening should land on.
	// The camera budget is derived from this, see cameraBudget() below.
	dingTime: 8.95,
});

// fixed timings from Game.doPull() / CapsuleAnimator (not tunable here, they're shared with 2024/2025)
export const PULL_TIMING = Object.freeze({
	musicStart: 0.75,		// song starts this long after the click
	cameraStart: 1.4,		// pull camera starts this long after the click
	capsuleOpenAt: 0.8,		// capsule 'Open' shape key starts this long into the capsule animation
});

/**
 * Returns how many seconds the pull camera has (mode 1 + mode 2) so the capsule
 * opens on the ding.
 *
 * With the defaults: 8.95 - (1.4 - 0.75) - 0.8 = 7.5s, the same as the old 10 x 0.75s zooms.
 *
 * @param {Object} s - settings
 * @returns {Number}
 */
export function cameraBudget(s = pullPanSettings) {
	return s.dingTime - (PULL_TIMING.cameraStart - PULL_TIMING.musicStart) - PULL_TIMING.capsuleOpenAt;
}

// load anything saved earlier
function loadSaved() {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
		const out = {};
		Object.keys(PULL_PAN_DEFAULTS).forEach(k => {
			if (saved[k] !== undefined && typeof saved[k] === typeof PULL_PAN_DEFAULTS[k])
				out[k] = saved[k];
		});
		return out;
	} catch (e) {
		return {};
	}
}

// the live settings object
export const pullPanSettings = reactive({ ...PULL_PAN_DEFAULTS, ...loadSaved() });

// info about the most recent plan, for the debug panel to show
export const pullPanLastPlan = reactive({ plan: null, table: null });

// save on every change
watch(pullPanSettings, (s) => {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
	} catch (e) { /* private mode etc, ignore */ }
}, { deep: true });

/**
 * Puts all settings back to their defaults
 */
export function resetPullPanSettings() {
	Object.assign(pullPanSettings, PULL_PAN_DEFAULTS);
}
