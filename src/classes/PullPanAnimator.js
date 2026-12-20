/*
	PullPanAnimator.js
	------------------

	The 2026 pull camera. (2024 & 2025 still use PullCameraAnimator.js.)

	It reuses the same `.f_targ` empties as the old zooms: each `.f_targ` is a
	focus point, and each of its children is a camera position that looks at it.
	We call one (focus, child) combo a "pose".

	Instead of zooming in over and over, the camera does rotational pans
	around the globe, from pose to pose:

		Mode 1 - random pans. Start on a random pose, then swing around the globe
		         to another random pose: the camera's direction from the globe's
		         center is slerped, its distance from the center zooms out to a
		         peak half way and back in, and its orientation is slerped (with a
		         pull toward the globe's center at the peak so the whole globe is
		         framed). There can be several of these.

		Mode 2 - the finale. One more pan, from wherever mode 1 ended, to the
		         fixed front pose the capsule camera starts from. The camera
		         rumbles near the end: it ramps up, peaks around the capsule
		         appearing, and dies back down by the ding.

	Everything is in quaternions, so nothing flips or spins through the globe.

	Timing: pans move at a (roughly) constant speed, so each pan's duration is
	its camera path length / speed. The whole thing must end at exactly the
	time budget (so the capsule opens on the song's ding). The full sequence is
	planned up front when the pull starts:

		- mode 1 durations come straight from distance / speed
		- mode 2 picks its start pose using a precomputed table of path lengths
		  from every pose to the front pose, and then runs a little faster or
		  slower than the nominal speed (within the "wiggle" setting) to land
		  exactly on time.

	Settings live in PullPanSettings.js and can be tweaked in the hidden debug
	panel (PullDebugPanel.vue).
*/

// three
import * as THREE from 'three';

// app
import { pullPanSettings, pullPanLastPlan, cameraBudget, PULL_TIMING } from './PullPanSettings';

// how many samples we use to measure a pan's path length
const PATH_SAMPLES = 48;

// how many random plans we try when planning in 'speed' strategy
const PLAN_SAMPLES = 400;

// most mode 1 pans the planner will consider
const MAX_MODE1_PANS = 6;

// big turns count as extra travel, so pans that spin the camera a lot get a bit more time:
// each radian the camera turns (relative to looking at the globe) adds this many globe radii of "distance"
const TURN_COST = 0.5;

// some scratch objects so we don't allocate every frame
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _q1 = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _m1 = new THREE.Matrix4();
const _identity = new THREE.Quaternion();
const _up = new THREE.Vector3(0, 1, 0);
const _zAxis = new THREE.Vector3(0, 0, 1);
const _euler = new THREE.Euler();

// smooth ease in & out
const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

// pick a random entry from an array
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];


// main class export
class PullPanAnimator {

	/**
	 * Constructs the PullPanAnimator
	 *
	 * @param {THREE.Camera} camera - the camera to animate
	 * @param {THREE.Object3D[]} targets - the `.f_targ` focus targets (their children are the camera positions)
	 * @param {Object} opts
	 * @param {THREE.Vector3} opts.globeCenter - world center of the globe glass
	 * @param {Number} opts.globeRadius - radius of the globe glass
	 * @param {THREE.Vector3} opts.endPosition - where mode 2 ends (the capsule camera's starting position)
	 * @param {THREE.Euler} opts.endRotation - the capsule camera's rotation (roll is replaced by our own)
	 * @param {Object} opts.threeScene - the ThreeScene, whose render-time cameraShake hook we use for the rumble
	 */
	constructor(camera, targets, opts) {

		this.threeScene = opts.threeScene;

		// save our parameters
		this.camera = camera;
		this.center = opts.globeCenter.clone();
		this.globeRadius = opts.globeRadius;
		this.endPosition = opts.endPosition.clone();
		this.endRotation = opts.endRotation.clone();

		// build the list of poses from the scene's empties
		this.poses = [];
		targets.forEach(target => {
			const lookAt = target.getWorldPosition(new THREE.Vector3());
			target.children.forEach(child => {
				this.poses.push({
					id: `${target.userData.name || target.name} / ${child.userData.name || child.name}`,
					target,
					lookAt,
					position: child.getWorldPosition(new THREE.Vector3()),
				});
			});
		});

		// the front pose that mode 2 always ends on
		this.endPose = {
			id: 'front (capsule camera)',
			target: null,
			lookAt: null,
			position: this.endPosition,
		};

		// caches of path lengths, keyed by the peak zoom they were measured with
		this.pairLengthCache = new Map();
		this.cacheZoom = null;

		// roll (radians) mode 2 ends on; the capsule camera must start with this same roll
		this.endRoll = 0;

		// animation state
		this.animating = false;
		this.plan = null;

		// build the mode 2 table now, so it's ready before the first pull
		this.buildEndTable();
	}


	// ---------------------------------------------------------------------------------------------
	// path math
	// ---------------------------------------------------------------------------------------------

	/**
	 * Peak distance from the globe center during a pan, from the settings
	 */
	get peakRadius() {
		return pullPanSettings.peakZoom * this.globeRadius;
	}


	/**
	 * Gets the camera position along a pan from a to b
	 *
	 * @param {Object} a - pose (or node) we start at
	 * @param {Object} b - pose (or node) we end at
	 * @param {Number} u - progress along the path, 0-1
	 * @param {THREE.Vector3} out - where to write the position
	 * @param {Object} [cache] - optional per-pan cache from makePanGeometry()
	 * @returns {THREE.Vector3}
	 */
	pathPosition(a, b, u, out, cache = null) {

		const g = cache || this.makePanGeometry(a, b);

		// swing the direction from the globe center around the globe
		_q1.copy(_identity).slerp(g.swing, u);
		out.copy(g.dirA).applyQuaternion(_q1);

		// zoom out to the peak half way, and back in
		const linear = THREE.MathUtils.lerp(g.rA, g.rB, u);
		const w = Math.sin(Math.PI * u) ** 2;
		const r = THREE.MathUtils.lerp(linear, g.peak, w);

		return out.multiplyScalar(r).add(this.center);
	}


	/**
	 * Precomputes the parts of a pan that don't change over time
	 *
	 * @param {Object} a - pose we start at
	 * @param {Object} b - pose we end at
	 * @returns {Object}
	 */
	makePanGeometry(a, b) {

		const dirA = new THREE.Vector3().subVectors(a.position, this.center);
		const dirB = new THREE.Vector3().subVectors(b.position, this.center);
		const rA = dirA.length();
		const rB = dirB.length();
		dirA.normalize();
		dirB.normalize();

		// shortest rotation from A's direction to B's direction.
		// if they're (almost) opposite, go around the globe's vertical axis rather than over the top
		const swing = new THREE.Quaternion();
		if (dirA.dot(dirB) < -0.999) {
			swing.setFromAxisAngle(_up, Math.PI);
		} else {
			swing.setFromUnitVectors(dirA, dirB);
		}

		// never let the peak be closer than either end, so we always zoom out (or hold) mid-pan
		const peak = Math.max(this.peakRadius, rA, rB);

		return { dirA, dirB, rA, rB, swing, peak };
	}


	/**
	 * Measures the camera's travel distance along a pan: the length of its path, plus a bit
	 * for how far it has to turn (see TURN_COST). Measured without the random roll.
	 *
	 * @param {Object} a - pose we start at
	 * @param {Object} b - pose we end at
	 * @returns {Number}
	 */
	pathLength(a, b) {

		const g = this.makePanGeometry(a, b);
		const arc = this.arcTable(a, b, g);
		const length = arc[PATH_SAMPLES];

		// how much the camera turns, relative to its radial frame
		const seg = this.makeSegment(this.baseNode(a), this.baseNode(b), 0, 1, 0, 0);
		const turn = seg.relA.angleTo(seg.relMid) + seg.relMid.angleTo(seg.relB);

		return length + turn * TURN_COST * this.globeRadius;
	}


	/**
	 * How fast movement *looks* at a spot: the same world speed looks much faster up close
	 * (inside the glass) than from far out (where mode 2 ends). Travel is weighted by
	 * (2 globe radii / distance from the center) ^ distanceScaling, so with distanceScaling = 1
	 * on-screen speed stays about the same near or far. 0 = plain world units.
	 *
	 * @param {THREE.Vector3} pos
	 * @returns {Number}
	 */
	distanceWeight(pos) {
		const r = Math.max(pos.distanceTo(this.center), 0.5 * this.globeRadius);
		return Math.pow((2 * this.globeRadius) / r, pullPanSettings.distanceScaling);
	}


	/**
	 * Cumulative (distance weighted) travel along a pan, sampled at PATH_SAMPLES + 1 points.
	 * Used for the pan's length, and to move along the pan at an even on-screen speed.
	 *
	 * @returns {Float64Array}
	 */
	arcTable(a, b, g) {
		const arc = new Float64Array(PATH_SAMPLES + 1);
		this.pathPosition(a, b, 0, _v1, g);
		for (let i = 1; i <= PATH_SAMPLES; i++) {
			this.pathPosition(a, b, i / PATH_SAMPLES, _v2, g);
			_v3.addVectors(_v1, _v2).multiplyScalar(0.5);
			arc[i] = arc[i - 1] + _v1.distanceTo(_v2) * this.distanceWeight(_v3);
			_v1.copy(_v2);
		}
		return arc;
	}


	/**
	 * Turns a fraction of a pan's (weighted) travel into the path parameter u
	 *
	 * @param {Float64Array} arc - from arcTable()
	 * @param {Number} f - 0-1
	 * @returns {Number}
	 */
	arcToU(arc, f) {
		const total = arc[PATH_SAMPLES];
		if (total <= 1e-9) return f;
		const target = f * total;
		let i = 1;
		while (i < PATH_SAMPLES && arc[i] < target) i++;
		const span = arc[i] - arc[i - 1];
		const local = span > 1e-12 ? (target - arc[i - 1]) / span : 0;
		return (i - 1 + local) / PATH_SAMPLES;
	}


	/**
	 * Node for a pose with no random roll (cached on the pose)
	 */
	baseNode(pose) {
		if (pose === this.endPose)
			return this.endNodeNoRoll || (this.endNodeNoRoll = {
				pose, position: pose.position, quaternion: new THREE.Quaternion().setFromEuler(this.endRotation),
			});
		if (!pose.baseNode)
			pose.baseNode = this.makeNode(pose, 0);
		return pose.baseNode;
	}


	/**
	 * The settings path lengths depend on
	 */
	cacheKey() {
		return `${pullPanSettings.peakZoom}|${pullPanSettings.centerBias}|${pullPanSettings.distanceScaling}`;
	}


	/**
	 * Clears the length caches if the zoom / center settings changed since they were built
	 */
	checkCaches() {
		if (this.cacheZoom !== this.cacheKey()) {
			this.pairLengthCache.clear();
			this.buildEndTable();
		}
	}


	/**
	 * Path length between two poses (cached; the path doesn't depend on direction of travel's roll)
	 */
	pairLength(a, b) {
		const key = `${a.id}|${b.id}`;
		if (!this.pairLengthCache.has(key))
			this.pairLengthCache.set(key, this.pathLength(a, b));
		return this.pairLengthCache.get(key);
	}


	/**
	 * Builds the mode 2 lookup table: path length from every pose to the front pose.
	 * Speed-independent, so it's only rebuilt if the peak zoom / face-center settings change.
	 */
	buildEndTable() {

		this.cacheZoom = this.cacheKey();
		this.endTable = this.poses
			.map(pose => ({ pose, length: this.pathLength(pose, this.endPose) }))
			.sort((x, y) => x.length - y.length);

		// keep a copy for the debug panel
		pullPanLastPlan.table = this.endTable.map(e => ({ id: e.pose.id, length: e.length }));
	}


	/**
	 * Length from a pose to the front pose, from the table
	 */
	endLength(pose) {
		return this.endTable.find(e => e.pose === pose).length;
	}


	// ---------------------------------------------------------------------------------------------
	// orientation
	// ---------------------------------------------------------------------------------------------

	/**
	 * Makes a "node" for the plan: a pose plus the exact orientation the camera has there
	 * (looking at the pose's focus target, with a bit of random roll)
	 *
	 * @param {Object} pose
	 * @param {Number} [rollJitter] - max random roll in degrees (defaults to the setting)
	 * @returns {Object}
	 */
	makeNode(pose, rollJitter = pullPanSettings.rollJitter) {

		const quaternion = new THREE.Quaternion();
		_m1.lookAt(pose.position, pose.lookAt, _up);
		quaternion.setFromRotationMatrix(_m1);

		// random roll around the camera's own view axis
		const roll = THREE.MathUtils.degToRad((Math.random() * 2 - 1) * rollJitter);
		quaternion.multiply(_q2.setFromAxisAngle(_zAxis, roll));

		return { pose, position: pose.position, quaternion };
	}


	/**
	 * Makes the node for the front pose mode 2 ends on, with a random ±7° roll like the old capsule camera.
	 * The roll is saved in this.endRoll so the capsule camera can start from exactly the same pose.
	 */
	makeEndNode() {
		const rollDeg = 7;
		this.endRoll = (Math.random() < 0.5 ? -1 : 1) * THREE.MathUtils.degToRad(rollDeg);
		_euler.set(this.endRotation.x, this.endRotation.y, this.endRoll, this.endRotation.order);
		return {
			pose: this.endPose,
			position: this.endPosition,
			quaternion: new THREE.Quaternion().setFromEuler(_euler),
		};
	}


	/**
	 * Camera orientation along a pan.
	 *
	 * Each pose's orientation is stored relative to a "radial frame": a camera at that spot
	 * looking straight at the globe's center. Along the pan, the radial frame follows the camera
	 * around the globe (its "up" is carried along by the same swing rotation, so it can never
	 * line up with the view direction and flip), and the relative part is slerped from A's to B's.
	 * Mid-pan the relative part passes through "look at the center" (centerBias), so the
	 * zoomed out view frames the globe. At u=0 and u=1 this gives exactly A's and B's orientation.
	 *
	 * @param {Object} seg - the plan segment (from makeSegment)
	 * @param {Number} u - progress 0-1
	 * @param {THREE.Vector3} position - camera position at u
	 * @param {THREE.Quaternion} out
	 */
	pathOrientation(seg, u, position, out) {

		// radial frame at this point of the pan
		this.radialFrame(seg, u, position, out);

		// relative look: A's -> the peak look (toward the center) -> B's.
		// Done as two fixed slerps (rather than blending a moving target toward the center) so it can't
		// flip when a pose looks away from the center, like the ones inside the glass.
		// The turn is front-loaded on the way out (face the globe soon after leaving A) and
		// back-loaded on the way in (turn to B's target late), so the zoomed out part looks at the globe.
		if (u < 0.5)
			_q2.copy(seg.relA).slerp(seg.relMid, Math.sin(u * Math.PI));
		else
			_q2.copy(seg.relMid).slerp(seg.relB, 1 - Math.cos((u * 2 - 1) * Math.PI / 2));

		return out.multiply(_q2);
	}


	/**
	 * The radial frame (looking at the globe's center) at a point along a pan
	 *
	 * @param {Object} seg - the plan segment
	 * @param {Number} u - progress 0-1
	 * @param {THREE.Vector3} position - camera position at u
	 * @param {THREE.Quaternion} out
	 */
	radialFrame(seg, u, position, out) {
		_q1.copy(_identity).slerp(seg.geometry.swing, u);
		_v1.copy(seg.up0).applyQuaternion(_q1);
		_m1.lookAt(position, this.center, _v1);
		return out.setFromRotationMatrix(_m1);
	}


	// ---------------------------------------------------------------------------------------------
	// planning
	// ---------------------------------------------------------------------------------------------

	/**
	 * Builds a random chain of poses: a start pose plus `count` more, never the same focus target twice in a row,
	 * and avoiding focus targets already used in the chain while we can.
	 *
	 * @param {Number} count - how many mode 1 pans
	 * @returns {Object[]} poses, length count + 1
	 */
	randomChain(count) {
		const chain = [pick(this.poses)];
		const used = new Set([chain[0].target]);
		for (let i = 0; i < count; i++) {
			const prev = chain[chain.length - 1];
			let options = this.poses.filter(p => p.target !== prev.target && !used.has(p.target));
			if (options.length === 0)
				options = this.poses.filter(p => p.target !== prev.target);
			const next = pick(options);
			chain.push(next);
			used.add(next.target);
		}
		return chain;
	}


	/**
	 * Works out the lengths of a chain's mode 1 pans and its mode 2 pan
	 */
	measureChain(chain) {
		const mode1Lengths = [];
		for (let i = 0; i < chain.length - 1; i++)
			mode1Lengths.push(this.pairLength(chain[i], chain[i + 1]));
		const mode2Length = this.endLength(chain[chain.length - 1]);
		const mode1Total = mode1Lengths.reduce((s, l) => s + l, 0);
		return { chain, mode1Lengths, mode1Total, mode2Length };
	}


	/**
	 * Plans a whole pull: which poses, and how long each pan takes, so that it all adds up to the budget.
	 *
	 * @returns {Object} the plan
	 */
	makePlan() {

		this.checkCaches();

		const s = pullPanSettings;
		const budget = cameraBudget(s);
		let chosen = null;
		let mode1Speed, mode2Speed;
		let note = '';

		if (s.mode1Strategy === 'count') {

			// fixed number of pans: try a few random chains, and use the one whose
			// speed (to fit the budget exactly) is closest to the speed setting
			let best = null;
			for (let i = 0; i < 24; i++) {
				const m = this.measureChain(this.randomChain(Math.max(0, Math.round(s.panCount))));
				m.speed = (m.mode1Total + m.mode2Length) / budget;
				m.score = Math.abs(Math.log(m.speed / s.cameraSpeed));
				if (!best || m.score < best.score) best = m;
			}
			chosen = best;
			mode1Speed = mode2Speed = chosen.speed;
			note = `fixed ${chosen.mode1Lengths.length} pans, solved speed ${chosen.speed.toFixed(2)}`;

		} else {

			// speed strategy: mode 1 moves at the speed setting, the planner figures out how many pans fit.
			// Mode 2 then has to fill exactly what's left, within the wiggle room.
			const v = s.cameraSpeed;
			const wiggle = s.mode2Wiggle;
			const feasible = [];
			let fallback = null;

			for (let i = 0; i < PLAN_SAMPLES; i++) {
				const n = 1 + Math.floor(Math.random() * MAX_MODE1_PANS);
				const m = this.measureChain(this.randomChain(n));
				const mode1Time = m.mode1Total / v;
				const mode2Time = budget - mode1Time;
				if (mode2Time <= 0.05) continue;

				// how much faster (>1) or slower (<1) than nominal mode 2 has to go
				m.mode2Factor = (m.mode2Length / v) / mode2Time;
				m.mode2Time = mode2Time;
				if (m.mode2Factor >= 1 - wiggle && m.mode2Factor <= 1 + wiggle)
					feasible.push(m);

				const score = Math.abs(Math.log(m.mode2Factor));
				if (!fallback || score < fallback.score) { m.score = score; fallback = m; }
			}

			if (feasible.length) {
				// prefer plans where mode 2 runs close to nominal speed, but keep it random
				const comfy = feasible.filter(m => Math.abs(m.mode2Factor - 1) <= wiggle / 2);
				chosen = pick(comfy.length ? comfy : feasible);
				note = `${feasible.length}/${PLAN_SAMPLES} random plans fit`;
			} else if (fallback) {
				chosen = fallback;
				note = `nothing fit the wiggle room, mode 2 forced to ${(fallback.mode2Factor * 100).toFixed(0)}% speed`;
			} else {
				// even a single pan is longer than the whole budget at this speed: do one pan and
				// solve the speed instead
				chosen = this.measureChain(this.randomChain(1));
				const speed = (chosen.mode1Total + chosen.mode2Length) / budget;
				chosen.mode2Factor = speed / v;
				note = `speed too slow for even one pan, ran everything at ${speed.toFixed(2)}`;
				mode1Speed = mode2Speed = speed;
			}

			if (mode1Speed === undefined) {
				mode1Speed = v;
				mode2Speed = v * chosen.mode2Factor;
			}
		}

		// turn the chain into timed segments
		const nodes = chosen.chain.map(p => this.makeNode(p));
		nodes.push(this.makeEndNode());

		const segments = [];
		let t = 0;
		for (let i = 0; i < nodes.length - 1; i++) {
			const isMode2 = i === nodes.length - 2;
			const length = isMode2 ? chosen.mode2Length : chosen.mode1Lengths[i];
			const duration = isMode2 ? budget - t : length / mode1Speed;
			segments.push(this.makeSegment(nodes[i], nodes[i + 1], t, duration, length, isMode2 ? 2 : 1));
			t += duration;
		}

		const plan = {
			budget,
			strategy: s.mode1Strategy,
			mode1Speed,
			mode2Speed: segments[segments.length - 1].length / segments[segments.length - 1].duration,
			note,
			segments,
		};

		// share a summary with the debug panel
		pullPanLastPlan.plan = {
			budget,
			note,
			mode1Speed,
			mode2Speed: plan.mode2Speed,
			segments: segments.map(sg => ({
				mode: sg.mode,
				from: sg.a.pose.id,
				to: sg.b.pose.id,
				length: sg.length,
				start: sg.start,
				duration: sg.duration,
			})),
		};

		return plan;
	}


	/**
	 * Builds one timed pan
	 */
	makeSegment(a, b, start, duration, length, mode) {

		const geometry = this.makePanGeometry(a, b);
		const seg = { a, b, start, duration, length, mode, geometry };

		// travel table for even on-screen speed (not needed when we're only measuring, mode 0)
		if (mode !== 0)
			seg.arc = this.arcTable(a, b, geometry);

		// the radial frame's "up" at A: world up, flattened to be perpendicular to A's direction from the center
		seg.up0 = _up.clone().addScaledVector(geometry.dirA, -_up.dot(geometry.dirA));
		if (seg.up0.lengthSq() < 1e-6)
			seg.up0.set(0, 0, -1).addScaledVector(geometry.dirA, -(-geometry.dirA.z));
		seg.up0.normalize();

		// A's and B's orientations relative to the radial frames at each end
		const frame = new THREE.Quaternion();
		seg.relA = this.radialFrame(seg, 0, a.position, frame).clone().invert().multiply(a.quaternion);
		seg.relB = this.radialFrame(seg, 1, b.position, frame).clone().invert().multiply(b.quaternion);

		// the relative look at the peak of the pan: half way between A's and B's, pulled toward
		// looking straight at the center by centerBias (1 = exactly at the center)
		seg.relMid = seg.relA.clone().slerp(seg.relB, 0.5).slerp(_identity, pullPanSettings.centerBias);

		return seg;
	}


	// ---------------------------------------------------------------------------------------------
	// playback
	// ---------------------------------------------------------------------------------------------

	/**
	 * Starts the pull animation sequence
	 *
	 * @param {Function} onComplete - the method to call when the animation is complete
	 */
	start(onComplete) {

		this.onComplete = onComplete;
		this.plan = this.makePlan();
		this.animating = true;

		this.startTime = performance.now();
		this.applyTime(0);
		this.animate();
		this.startRumble();
	}


	/**
	 * Sets up the rumble for this pull. It runs on the scene's render-time shake hook, so it keeps
	 * going on the capsule camera after we hand over to it.
	 *
	 * Window: from rumbleStart of the way through mode 2, to rumbleEnd seconds from the ding
	 * (the ding is when the capsule opens, capsuleOpenAt after our budget ends).
	 * Intensity ramps 0 -> peak half way -> 0.
	 */
	startRumble() {

		if (!this.threeScene) return;

		const mode2 = this.plan.segments[this.plan.segments.length - 1];
		const from = mode2.start + THREE.MathUtils.clamp(pullPanSettings.rumbleStart, 0, 1) * mode2.duration;
		const to = this.plan.budget + PULL_TIMING.capsuleOpenAt + pullPanSettings.rumbleEnd;
		this.plan.rumble = { from, to };
		if (pullPanLastPlan.plan)
			pullPanLastPlan.plan.rumble = { from, to };
		if (to - from < 0.05) {
			this.threeScene.cameraShake = null;
			return;
		}

		// random phases so every rumble is a little different
		const phases = Array.from({ length: 6 }, () => Math.random() * Math.PI * 2);
		const startTime = this.startTime;

		const shake = (cam) => {
			const elapsed = (performance.now() - startTime) / 1000;
			if (elapsed >= to) return false;
			if (elapsed < from) return true;

			// 0 -> 1 -> 0 over the window, smoothed at both ends and the peak
			const x = (elapsed - from) / (to - from);
			const env = THREE.MathUtils.smoothstep(Math.min(x, 1 - x) * 2, 0, 1);
			this.applyRumble(cam, elapsed, env * pullPanSettings.rumbleIntensity, phases);

			// shake the snow up along with the camera
			if (this.threeScene.particleSystem && pullPanSettings.snowStir > 0)
				this.threeScene.particleSystem.stirUpParticles(env * pullPanSettings.rumbleIntensity * pullPanSettings.snowStir);
			return true;
		};
		this.threeScene.cameraShake = shake;
	}


	/**
	 * Recursive frame-by-frame animation method
	 */
	animate() {
		const loop = () => {
			if (!this.animating) return;

			const elapsed = (performance.now() - this.startTime) / 1000;
			if (elapsed >= this.plan.budget) {
				this.finish();
				return;
			}
			this.applyTime(elapsed);
			requestAnimationFrame(loop);
		};
		requestAnimationFrame(loop);
	}


	/**
	 * Puts the camera where it should be at the given time into the plan
	 *
	 * @param {Number} elapsed - seconds since start
	 */
	applyTime(elapsed) {

		const segments = this.plan.segments;
		let seg = segments.find(sg => elapsed < sg.start + sg.duration) || segments[segments.length - 1];
		const t = THREE.MathUtils.clamp((elapsed - seg.start) / seg.duration, 0, 1);

		// ease over the pan's (distance weighted) travel, so on-screen speed is even
		const u = seg.arc ? this.arcToU(seg.arc, easeInOutSine(t)) : easeInOutSine(t);

		this.pathPosition(seg.a, seg.b, u, this.camera.position, seg.geometry);
		this.pathOrientation(seg, u, this.camera.position, this.camera.quaternion);
	}


	/**
	 * Shakes a camera a bit, on top of its pose (the scene undoes it after rendering)
	 *
	 * @param {THREE.Camera} cam - the camera being rendered
	 * @param {Number} elapsed - seconds since start (drives the shake)
	 * @param {Number} k - intensity right now
	 * @param {Number[]} p - random phases
	 */
	applyRumble(cam, elapsed, k, p) {

		if (k <= 0) return;

		const wobble = (f1, f2, ph1, ph2) =>
			0.6 * Math.sin(elapsed * Math.PI * 2 * f1 + ph1) + 0.4 * Math.sin(elapsed * Math.PI * 2 * f2 + ph2);

		// position shake (in the camera's own frame) and a small rotational shake
		const posAmp = 0.04 * this.globeRadius * k;
		const rotAmp = THREE.MathUtils.degToRad(1.2) * k;

		_v1.set(wobble(13, 29, p[0], p[1]), wobble(17, 31, p[2], p[3]), 0)
			.multiplyScalar(posAmp)
			.applyQuaternion(cam.quaternion);
		cam.position.add(_v1);

		_euler.set(
			wobble(11, 23, p[4], p[0]) * rotAmp,
			wobble(14, 27, p[5], p[2]) * rotAmp,
			wobble(9, 19, p[1], p[3]) * rotAmp * 0.5
		);
		cam.quaternion.multiply(_q1.setFromEuler(_euler));
	}


	/**
	 * Lands exactly on the front pose and calls our callback (the rumble carries on by itself)
	 */
	finish() {
		this.animating = false;
		const last = this.plan.segments[this.plan.segments.length - 1];
		this.camera.position.copy(last.b.position);
		this.camera.quaternion.copy(last.b.quaternion);
		if (this.onComplete)
			this.onComplete();
	}


	/**
	 * Stops without calling the callback (e.g. on level switch)
	 */
	stop() {
		this.animating = false;
		if (this.threeScene)
			this.threeScene.cameraShake = null;
	}
}

export default PullPanAnimator;
