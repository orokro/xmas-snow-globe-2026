/*
	AutoResolution.js
	-----------------

	Opt-in mode (?autores in the URL) that watches the frame rate and scales the 3D render's
	resolution to suit: lower when the game runs slowly, back up when there's room to spare.
	Only the 3D canvas is affected, the browser stretches it to fit; the UI stays sharp.

	- the frame rate is the median over about a second, so one-off hitches don't count
	- after two slow seconds in a row the resolution drops, further at once if it's very slow
	- after a while at full speed it tries one step up. If that turns out too slow it goes back
	  down and waits twice as long before trying again, so it doesn't keep flipping
	- if even the lowest resolution barely helps, pixels aren't what's slow, so it goes back to
	  full resolution and stays there until another year is loaded

	ThreeScene.js calls update() every frame and applies the scale it returns.
*/

// vue
import { reactive } from 'vue';

// resolution steps, as a fraction of the normal width & height (0.5 = a quarter of the pixels)
const STEPS = [1, 0.85, 0.7, 0.6, 0.5];

const SLOW_FPS = 48;			// below this, lower the resolution
const FAST_FPS = 55;			// above this, there may be room to raise it (between the two: leave it)
const WINDOW_MS = 1000;			// how long each frame rate measurement takes
const SLOW_WINDOWS = 2;			// slow measurements in a row before lowering
const RAISE_AFTER_MS = 8000;	// time at full speed before trying a step up...
const RAISE_AFTER_MAX_MS = 120000;	// ...which doubles after each failed try, up to this
const MIN_GAIN = 1.15;			// the lowest step must be at least this much faster to be worth it
const MAX_FRAME_MS = 1000;		// longer gaps (hidden tab, loading) aren't frames, start over

// what it's doing right now, for the FPS counter
export const autoResolutionState = reactive({
	enabled: new URLSearchParams(window.location.search).has('autores'),
	scale: 1,
	gaveUp: false,
});

export class AutoResolution {

	constructor() {
		this.step = 0;
		this.raiseAfter = RAISE_AFTER_MS;
		this.restart();
	}


	/**
	 * Starts over for a newly loaded year (keeps the current resolution as the starting point)
	 */
	restart() {
		this.fullFps = null;		// frame rate at full resolution, measured just before lowering it
		this.justRaised = false;	// true while a step up is on trial
		autoResolutionState.gaveUp = false;
		this.clearMeasurements();
	}


	/**
	 * Forgets the current measurements, e.g. after the resolution changed
	 */
	clearMeasurements() {
		this.lastTime = null;
		this.frames = [];
		this.elapsed = 0;
		this.slowWindows = 0;
		this.fastMs = 0;
	}


	/**
	 * Call once per frame
	 *
	 * @param {Number} now - current time in ms
	 * @returns {Number|null} the new resolution scale if it should change, otherwise null
	 */
	update(now) {

		if (autoResolutionState.gaveUp) return null;

		const frameMs = this.lastTime === null ? null : now - this.lastTime;
		this.lastTime = now;
		if (frameMs === null) return null;
		if (frameMs > MAX_FRAME_MS) {
			this.clearMeasurements();
			return null;
		}

		this.frames.push(frameMs);
		this.elapsed += frameMs;
		if (this.elapsed < WINDOW_MS) return null;

		// a full window: get its median frame rate
		this.frames.sort((a, b) => a - b);
		const fps = 1000 / this.frames[this.frames.length >> 1];
		const windowMs = this.elapsed;
		this.frames = [];
		this.elapsed = 0;

		if (fps < SLOW_FPS) {
			this.fastMs = 0;
			this.slowWindows++;
			return this.slowWindows >= SLOW_WINDOWS ? this.lower(fps) : null;
		}

		this.slowWindows = 0;
		this.fastMs = fps >= FAST_FPS ? this.fastMs + windowMs : 0;
		if (this.fastMs >= this.raiseAfter && this.step > 0) {
			this.justRaised = true;
			return this.setStep(this.step - 1);
		}

		// a step up that held for a few seconds is a keeper
		if (this.justRaised && this.fastMs >= RAISE_AFTER_MS / 2) {
			this.justRaised = false;
			this.raiseAfter = RAISE_AFTER_MS;
		}
		return null;
	}


	/**
	 * Too slow: go down, or give up if the lowest resolution didn't help
	 *
	 * @param {Number} fps - the measured frame rate
	 * @returns {Number|null} the new scale, or null to stay put
	 */
	lower(fps) {

		if (this.step === 0)
			this.fullFps = fps;

		// already at the bottom
		if (this.step === STEPS.length - 1) {
			if (this.fullFps === null || fps >= this.fullFps * MIN_GAIN) return null;
			autoResolutionState.gaveUp = true;
			return this.setStep(0);
		}

		// the step up we just tried was too much: undo it and wait longer before the next try
		if (this.justRaised) {
			this.justRaised = false;
			this.raiseAfter = Math.min(this.raiseAfter * 2, RAISE_AFTER_MAX_MS);
			return this.setStep(this.step + 1);
		}

		// frame time roughly follows the pixel count (scale squared), so aim straight for a scale
		// that should be fast enough instead of crawling down one step at a time
		const wanted = STEPS[this.step] * Math.sqrt(fps / FAST_FPS);
		let step = this.step + 1;
		while (step < STEPS.length - 1 && STEPS[step] > wanted) step++;
		return this.setStep(step);
	}


	setStep(step) {
		this.step = step;
		this.clearMeasurements();
		autoResolutionState.scale = STEPS[step];
		return STEPS[step];
	}

}
