/*
	SnowGlobeParticleSystem.js
	--------------------------

	This file provides a class that extends the ThreeJS Object3D class.

	This class will be our particle for the snow globe.
*/

// ThreeJS Imports
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// snowflake look: each flake is a soft, lumpy blob (not a square) with its own size, spin & opacity
const FLAKE_SIZE = 0.06;			// average flake size (world units), same as the old square points
const FLAKE_SIZE_VARIATION = 0.6;	// sizes range from (1 - this) to (1 + this) times FLAKE_SIZE
const FLAKE_SPIN = 1.2;				// max spin speed (radians / second)

const flakeVertexShader = /* glsl */`
	attribute float size;
	attribute float seed;
	uniform float uScale;		// half the drawing buffer height, like PointsMaterial's size attenuation
	varying float vSeed;
	void main() {
		vSeed = seed;
		vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
		gl_PointSize = size * uScale / -mvPosition.z;
		gl_Position = projectionMatrix * mvPosition;
	}
`;

const flakeFragmentShader = /* glsl */`
	uniform float uTime;
	uniform float uSpin;
	varying float vSeed;
	void main() {
		// point coords -> -1..1, spun by a per-flake amount
		vec2 p = gl_PointCoord * 2.0 - 1.0;
		float ang = vSeed * 6.2831 + uTime * uSpin * (fract(vSeed * 7.31) - 0.5) * 2.0;
		float c = cos(ang), s = sin(ang);
		p = mat2(c, -s, s, c) * p;

		// lumpy outline: a circle with a few random wobbles around its edge
		float a = atan(p.y, p.x);
		float edge = 0.78
			+ 0.10 * sin(a * 3.0 + vSeed * 40.0)
			+ 0.07 * sin(a * 5.0 + vSeed * 91.0)
			+ 0.04 * sin(a * 8.0 + vSeed * 13.0);
		float alpha = 1.0 - smoothstep(edge * 0.45, edge, length(p));
		alpha *= 0.7 + 0.3 * fract(vSeed * 3.17);	// some flakes a bit fainter
		if (alpha < 0.02) discard;
		gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
	}
`;

// main export
export class SnowGlobeParticleSystem extends THREE.Object3D {

	/**
	 * Builds our snow globe particle system
	 *
	 * @param {Number} particleCount - how many particles to create & simulate
	 * @param {Number} radius - radius of the snow globe
	 * @param {THREE.Camera} camera - the camera to follow for shaking simulation
	 * @param {OrbitControls} controls - the controls to listen to for shaking simulation
	 */
	constructor(particleCount, radius, camera, controls) {

		// always call this when extending
		super();

		// save our initial values
		this.particleCount = particleCount;
		this.radius = radius;
		this.camera = camera;
		this.controls = controls;

		// create a group to hold our particles
		this.particles = new THREE.Group();

		// initialize the particles & add them to our base object
		this.initParticles();
		this.add(this.particles);

		// React to control changes to simulate shaking
		this.previousCameraPosition = new THREE.Vector3().copy(camera.position);
		controls.addEventListener('change', this.onControlsChange.bind(this));
	}


	/**
	 * Initializes the particles in the snow globe
	 */
	initParticles() {

		// create a new buffer geometry to hold our particles
		const geometry = new THREE.BufferGeometry();

		// create arrays to hold our positions & velocities (plus per-flake size & random seed)
		const positions = [];
		const velocity = [];
		const sizes = [];
		const seeds = [];

		// loop to spawn particles
		for (let i = 0; i < this.particleCount; i++) {

			// create a random vertex
			const vertex = new THREE.Vector3(
				(Math.random() * 2 - 1) * this.radius,
				(Math.random() * 2 - 1) * this.radius,
				(Math.random() * 2 - 1) * this.radius
			);

			// if the vertex is outside the radius, normalize it
			if (vertex.length() > this.radius) {
				vertex.normalize().multiplyScalar(this.radius);
			}

			// save position & a random initial velocity
			positions.push(vertex.x, vertex.y, vertex.z);
			velocity.push((Math.random() - 0.5) * 0.1, -Math.random() * 0.02, (Math.random() - 0.5) * 0.1);
			sizes.push(FLAKE_SIZE * (1 + (Math.random() * 2 - 1) * FLAKE_SIZE_VARIATION));
			seeds.push(Math.random());

			// TODO: get rid of the initial velocity and use fixed random X/Z positions instead
			// then we'll start with (0, 0, 0) for initial velocity
			// velocity.push(0, 0, 0);
		}

		// set the position & velocity attributes
		geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
		geometry.setAttribute('velocity', new THREE.Float32BufferAttribute(velocity, 3));
		geometry.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1));
		geometry.setAttribute('seed', new THREE.Float32BufferAttribute(seeds, 1));

		// soft round-ish flakes instead of the old square points
		const material = new THREE.ShaderMaterial({
			uniforms: {
				uScale: { value: 400 },
				uTime: { value: 0 },
				uSpin: { value: FLAKE_SPIN },
			},
			vertexShader: flakeVertexShader,
			fragmentShader: flakeFragmentShader,
			transparent: true,
			depthWrite: false,		// so a flake's soft corners don't hide the flakes behind it
		});
		this.particleSystem = new THREE.Points(geometry, material);

		// draw before the (transparent) globe glass, so the glass blends over the snow like before
		this.particleSystem.renderOrder = -1;

		// keep the size attenuation in step with the screen size, and tick the spin clock
		const bufferSize = new THREE.Vector2();
		const startTime = performance.now();
		this.particleSystem.onBeforeRender = (renderer) => {
			renderer.getDrawingBufferSize(bufferSize);
			material.uniforms.uScale.value = bufferSize.y * 0.5;
			material.uniforms.uTime.value = (performance.now() - startTime) / 1000;
		};
		this.particles.add(this.particleSystem);

		// do initial shake
		this.stirUpParticles(0.1);
	}


	/**
	 * Reacts to control changes to simulate shaking
	 */
	onControlsChange() {

		// calculate the change in camera position
		const delta = this.camera.position.clone().sub(this.previousCameraPosition);

		// calculate the intensity of the shake
		const intensity = delta.length() * 0.05;
		this.stirUpParticles(intensity);

		// save for next time
		this.previousCameraPosition.copy(this.camera.position);
	}


	/**
	 * Stirs up the particles with a given intensity
	 *
	 * @param {Number} intensity - how much to stir up the particles
	 */
	stirUpParticles(intensity) {

		const positions = this.particleSystem.geometry.attributes.position;
		const velocities = this.particleSystem.geometry.attributes.velocity;

		for (let i = 0; i < positions.count; i++) {

			// apply intensity to Y with a random factor
			velocities.setY(i, velocities.getY(i) + intensity * (Math.random() - 0.5));

			// apply random X and Z
			velocities.setX(i, velocities.getX(i) + (Math.random() - 0.5) * 0.001);
			velocities.setZ(i, velocities.getZ(i) + (Math.random() - 0.5) * 0.001);

			// cap max velocity
			if (velocities.getY(i) > 0.1) {
				velocities.setY(i, 0.1);
			}

			// TODO: better particle coverage
			// if a particle is near the edge, push it back in by a random amount
			// const x = positions.getX(i);
			// const y = positions.getY(i);
			// const z = positions.getZ(i);
			// const vertex = new THREE.Vector3(x, y, z);
			// if (vertex.length() > this.radius*0.5) {

			// 	// scale it in with some random factor
			// 	const scale = Math.random() * 0.8;
			// 	vertex.normalize().multiplyScalar(this.radius * (1 - scale));
			// 	positions.setXYZ(i, vertex.x, vertex.y, vertex.z);
			// }
		}

		velocities.needsUpdate = true;
	}


	/**
	 * Updates the particles
	 */
	update() {

		// loop through all particles (works on the raw arrays, no per-particle allocations,
		// since there are a lot more flakes now)
		const positions = this.particleSystem.geometry.attributes.position;
		const velocities = this.particleSystem.geometry.attributes.velocity;
		const pos = positions.array;
		const vel = velocities.array;
		const radius = this.radius;
		const bottomLimit = -radius * 0.995;
		for (let i = 0; i < this.particleCount; i++) {

			const k = i * 3;
			let x = pos[k] + vel[k];
			let y = pos[k + 1] + vel[k + 1];
			let z = pos[k + 2] + vel[k + 2];

			const len = Math.sqrt(x * x + y * y + z * z);
			if (len > radius) {
				const f = radius / len;
				x *= f; y *= f; z *= f;
			}

			pos[k] = x; pos[k + 1] = y; pos[k + 2] = z;

			// if the particle is below the ground, bounce it back up
			if (y < bottomLimit) {
				vel[k + 1] = 0;
			}else{
				// apply some gravity
				vel[k + 1] -= 0.00005;
			}
		}

		positions.needsUpdate = true;
	}

}
