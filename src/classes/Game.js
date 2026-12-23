/*
	Game.js
	-------
	This is the main file that provides a class for controlling our game.
	Now supports URL Query Params (e.g. ?year=2024).
*/

// vue
import { ref, shallowRef, computed } from 'vue';

// three
import * as THREE from 'three';

// app imports
import ThreeScene from './ThreeScene';
import RaycasterManager from './RaycasterManager';
import ToastManager from './ToastManager';
import PresentUnboxing from './PresentUnboxing';
import CapsuleAnimator from './CapsuleAnimator';
import PullCameraAnimator from './PullCameraAnimator';
import PullPanAnimator from './PullPanAnimator';
// import our data
import { levels } from './Data';

// main export
export class Game {

	// some static constants for game state & modes
	static MODE = {
		LOADING: 0,
		UNPACKING: 10,
		PLAYING: 20,
	};
	static MENU = {
		CATS: 0,
		GATCHA: 10,
	};

	// how many pulls the multi-pull button spends at once (one animation, several notes)
	static MULTI_PULL_SIZE = 5;


	/**
	 *
	 * @param {ThreeScene} scene - reference to the ThreeJS scene
	 * @param {ToastManager} toastManager - reference to the ToastManager
	 * @param {ModalManager} modalManager - reference to the ModalManager
	 * @param {BGMPlayer} bgmPlayer - reference to the BGMPlayer
	 */
	constructor(scene, toastManager, modalManager, bgmPlayer) {

		// save our scene & state managers
		this.scene = scene;
		this.toastManager = toastManager;
		this.modalManager = modalManager;
		this.bgmPlayer = bgmPlayer;

		// load some sfx for the game
		this.heySound = new Audio('assets/sfx/hey.mp3');
		this.yaySound = new Audio('assets/sfx/yay.mp3');
		this.gatchaWoosh = new Audio('assets/sfx/gatcha_woosh.mp3');
		this.woosh = new Audio('assets/sfx/unwrap.mp3');

		// true until scene is ready
		this.mode = ref(Game.MODE.LOADING);

		// arrays of which cats we've & which gatcha quotes we've seen
		this.foundCats = shallowRef([]);
		this.gatchaQuotesSeen = shallowRef([]);

		// true if one of our menus is open
		this.catsMenuOpen = ref(false);
		this.gatchaMenuOpen = ref(false);

		// true when all cats / gatcha quotes have been found
		this.allCatsFound = ref(false);
		this.allGatchaQuotesFound = ref(false);

		// counters
		this.catsMenuCount = ref(0);
		this.gatchaMenuCount = ref(0);

		// the number of pulls the user has unlocked
		this.gatchaPulls = ref(0);
		this.gatchaUnlocked = ref(false);

		// true when we're doing a gatcha pull
		this.doingPull = ref(false);
		this.hideUI = ref(false);

		// animation flags
		this.doingPullCameraAnimation = ref(false);
		this.doingCapsuleAnimation = ref(false);

		// the picked quote(s): pickedQuotes holds every note from the current pull
		// (1 for a normal pull, up to MULTI_PULL_SIZE for a multi-pull), pickedQuote is the first
		this.pickedQuote = shallowRef(null);
		this.pickedQuotes = shallowRef([]);

		// how many notes the pull in progress will hand out
		this.pullSize = ref(1);


		// --- NEW: URL PARAMETER LOGIC ---

		// 1. Parse URL for ?year=XXXX
		const urlParams = new URLSearchParams(window.location.search);
		const requestedYear = urlParams.get('year');

		// 2. Default to '2026'
		let initialYear = '2026';

		// 3. If requested year exists in our data, use it
		if (requestedYear && levels[requestedYear]) {
			initialYear = requestedYear;
		}

		// Set the state
		this.currentLevelKey = ref(initialYear);
		this.currentLevelData = computed(() => levels[this.currentLevelKey.value]);
		this.isTransitioning = ref(false);

		// Load initial level
		this.loadLevel(this.currentLevelKey.value);
	}


	/**
	 * Loads a specific level's model and sets up the scene
	 */
	async loadLevel(yearKey) {

		// If we are currently in LOADING mode, this is the first load.
		const isFirstLoad = this.mode.value === Game.MODE.LOADING;

		this.currentLevelKey.value = yearKey;
		const levelData = levels[yearKey];

		// Update Audio
		if (this.bgmPlayer && levelData.pullMusic) {
			this.bgmPlayer.setGatchaTrack(`assets/sfx/${levelData.pullMusic}`);
		}

		// 2. NEW: Setup Background Music
		if (this.bgmPlayer && levelData.bgmMusic) {
			this.bgmPlayer.setBGMTrack(`assets/sfx/${levelData.bgmMusic}`);
		}

		// Init Data
		this.initGameData(levelData);

		// Load Model
		await this.scene.loadLevel(levelData.model);

		// Start Game
		this.beginGame(!isFirstLoad);
	}

	/**
	 * Called by UI to switch levels
	 */
	switchLevel(targetYear) {
		if (this.isTransitioning.value) return;
		if (targetYear === this.currentLevelKey.value) return;

		this.isTransitioning.value = true;

		// Optional: Update the URL without reloading page so sharing works
		const newUrl = new URL(window.location);
		newUrl.searchParams.set('year', targetYear);
		window.history.pushState({}, '', newUrl);

		setTimeout(async () => {
			await this.loadLevel(targetYear);
			setTimeout(() => {
				this.isTransitioning.value = false;
			}, 500);
		}, 1000);
	}


	initGameData(levelData) {
		// Reset counters
		this.foundCats.value = levelData.cats.map((cat, i) => ({
			...cat,
			id: `cat_${i}`,
			found: false,
		}));

		// Reset quotes
		let quotes = levelData.quotes.map((quote, i) => ({
			...quote,
			id: `quote_${i}`,
			found: false,
		}));
		quotes = quotes.sort(() => Math.random() - 0.5);
		this.gatchaQuotesSeen.value = quotes;

		// Reset flags
		this.allCatsFound.value = false;
		this.allGatchaQuotesFound.value = false;
		this.catsMenuCount.value = 0;
		this.gatchaMenuCount.value = 0;
		this.gatchaPulls.value = 0;
		this.gatchaUnlocked.value = false;
		this.doingPull.value = false;
	}

	/**
	 * This will play one of the sounds we build in the constructor
	 */
	playSound(sound) {
		if (this.bgmPlayer) {
			this.bgmPlayer.playSFX(sound);
		}
	}


	/**
	 * Sets up the game state after the scene is loaded.
	 */
	beginGame(skipUnboxing = false) {

		// 1. CLEANUP: Destroy old present raycaster
		if (this.presentUnboxing) {
			this.presentUnboxing.destroy();
			this.presentUnboxing = null;
		}

		// 2. CLEANUP: Destroy old cat raycaster
		this.buildKittehRaycaster();

		// 3. Re-initialize Animators
		const capsuleObj = this.scene.$('#Capsule');
		if (capsuleObj) {
			this.capsuleAnimator = new CapsuleAnimator(
				capsuleObj.children,
				this.scene,
				() => { }
			);
		}

		// Ensure your new model has .f_targ target objects!
		const levelData = levels[this.currentLevelKey.value];
		if (levelData.pullAnimation === 'pans' && this.capsuleAnimator) {

			// 2026+: rotational pans around the globe, ending on the capsule camera's starting pose
			const globeGlass = this.scene.$('#GlobeGlass');
			const globeCenter = globeGlass.getWorldPosition(new THREE.Vector3());
			const globeRadius = new THREE.Box3().setFromObject(globeGlass).getSize(new THREE.Vector3()).x / 2;
			this.pullCameraAnimator = new PullPanAnimator(
				this.scene.pullCamera,
				this.scene.$('.f_targ'),
				{
					globeCenter,
					globeRadius,
					endPosition: this.capsuleAnimator.getCameraStartPos(),
					endRotation: this.scene.capsuleCamera.rotation,
					threeScene: this.scene,
				}
			);
		} else {

			// 2024 & 2025: the original repeated zoom-ins
			this.pullCameraAnimator = new PullCameraAnimator(
				this.scene.pullCamera,
				this.scene.$('.f_targ'),
				levelData.pullCount,
				0.75, 1.2
			);
		}

		// --- BRANCHING LOGIC ---

		if (skipUnboxing) {
			// == INSTANT PLAY ==
			console.log("Skipping Unboxing");
			this.mode.value = Game.MODE.PLAYING;

			const giftBox = this.scene.$('#GiftBox');
			if (giftBox) giftBox.visible = false;
			this.scene.updateShadows();

			if (this.scene.particleSystem) {
				this.scene.particleSystem.stirUpParticles(0.5);
			}

		} else {
			// == FIRST LOAD ==
			console.log("First Load Unboxing");
			this.mode.value = Game.MODE.UNPACKING;

			const giftBox = this.scene.$('#GiftBox');
			if (giftBox) {
				giftBox.visible = true;
				this.scene.updateShadows();
				// Pass BGMPlayer to Unboxing
				this.presentUnboxing = new PresentUnboxing(giftBox.children, this.scene, this.bgmPlayer, () => {
					this.mode.value = Game.MODE.PLAYING;
					this.scene.particleSystem.stirUpParticles(.2);
					giftBox.visible = false;
					this.scene.updateShadows();
					this.playSound(this.heySound);
					this.modalManager.showModal('Find some hidden kitties!', 'Hey You!');
				});
			} else {
				console.warn("No #GiftBox found.");
				this.mode.value = Game.MODE.PLAYING;
			}

			this.playSound(this.heySound);
			this.modalManager.showModal('Click the present to unwrap it!', 'Hey You!');
		}

		// Unlock UI
		this.isTransitioning.value = false;
	}


	/**
	 * Build a ray caster that responds to hidden kittehs
	 */
	buildKittehRaycaster() {
		if (this.catRaycaster) {
			this.catRaycaster.destroy();
		}

		this.catRaycaster = new RaycasterManager(this.scene);
		const filter = [
			...this.scene.$('.cat'),
		];
		this.catRaycaster.setFilter(filter);

		// cats can't be clicked through solid things, except the ones this year lets clicks through
		this.catRaycaster.setOcclusion(this.currentLevelData.value.clickThrough);

		this.catRaycaster.onHit((hit) => {
			if (this.mode.value !== Game.MODE.PLAYING) return;

			// during a pull the screen shows another camera, so a click there isn't aimed at a cat
			if (this.doingPull.value) return;

			let catObjectName = hit.object.userData.name;
			while (!catObjectName) {
				hit.object = hit.object.parent;
				catObjectName = hit.object.userData.name;
				if (!hit.object.parent) break;
			}

			if (catObjectName) {
				catObjectName = catObjectName.split(' ')[0].replace('#', '').toLowerCase();
				const currentLevelCats = this.currentLevelData.value.cats;

				if (currentLevelCats.find(cat => cat.object.toLowerCase() === catObjectName)) {
					this.findCat(catObjectName);
				}
			}
		});
	}


	/**
	 * Shows or toggles one of our game menus
	 */
	showMenu(menu) {
		this.playSound(this.woosh);
		if (menu === Game.MENU.CATS && this.catsMenuOpen.value) {
			this.catsMenuOpen.value = false;
			return;
		}
		if (menu === Game.MENU.GATCHA && this.gatchaMenuOpen.value) {
			this.gatchaMenuOpen.value = false;
			return;
		}
		if (this.catsMenuOpen.value || this.gatchaMenuOpen.value) {
			this.catsMenuOpen.value = false;
			this.gatchaMenuOpen.value = false;
		}

		if (menu === Game.MENU.CATS) {
			this.catsMenuOpen.value = true;
			this.catsMenuCount.value = 0;
		}
		else if (menu === Game.MENU.GATCHA) {
			this.gatchaMenuOpen.value = true;
			this.gatchaMenuCount.value = 0;
		}
	}


	/**
	 * This function will be called when the user clicks on a cat in the scene.
	 */
	findCat(catObjectName) {
		catObjectName = catObjectName.split(' ')[0].replace('#', '').toLowerCase();
		const foundCats = this.foundCats.value;
		const foundCat = foundCats.find(cat => cat.object.toLowerCase() === catObjectName);

		if (foundCat.found) return;

		foundCat.found = true;
		this.foundCats.value = [...foundCats]; // trigger reactivity
		this.allCatsFound.value = foundCats.every(cat => cat.found);

		if (this.catsMenuOpen.value === false)
			this.catsMenuCount.value++;

		// Use helper for SFX
		this.playSound('assets/sfx/meow.mp3');

		// Logic for adding pulls
		const totalQuotes = levels[this.currentLevelKey.value].quotes.length;
		// spread the quotes over the cats (at least 12, so 2024/2025 keep their old rates)
		const catCount = Math.max(12, levels[this.currentLevelKey.value].cats.length);
		let pullsToAdd = Math.floor(totalQuotes / catCount);
		this.gatchaPulls.value += pullsToAdd;

		this.gatchaUnlocked.value = true;

		if (this.allCatsFound.value) {
			this.playSound(this.yaySound);
			this.modalManager.showModal('You found all the kittehs!', 'Congratulations!');

			const quotes = this.gatchaQuotesSeen.value;
			const unseenQuotes = quotes.filter(quote => !quote.found);
			pullsToAdd = unseenQuotes.length - this.gatchaPulls.value;
			if (unseenQuotes.length > this.gatchaPulls.value)
				this.gatchaPulls.value = unseenQuotes.length;
		}

		// don't double up when the display name already ends in Cat/Kitty/Kitteh (e.g. 2026 names)
		const catLabel = /(cat|kitty|kitteh|kitten)$/i.test(foundCat.name) ? foundCat.name : `${foundCat.name} Kitteh`;
		this.toastManager.showToastMsg(`You found ${catLabel}!`, `+${pullsToAdd} Gatcha Pulls!`);

		if (this.allGatchaQuotesFound.value) {
			this.gatchaPulls.value = 0;
		}
	}


	/**
	 * Number of quotes in this level the player hasn't pulled yet
	 */
	unseenQuoteCount() {
		return this.gatchaQuotesSeen.value.filter(quote => !quote.found).length;
	}


	/**
	 * True when the player can spend a whole multi-pull at once
	 * (enough pulls banked and enough unseen quotes left to fill it)
	 */
	canMultiPull() {
		const size = Game.MULTI_PULL_SIZE;
		return this.gatchaPulls.value >= size && this.unseenQuoteCount() >= size;
	}


	/**
	 * Starts gatcha pull animate sequence
	 *
	 * @param {Number} count - how many pulls to spend in this one animation (1, or MULTI_PULL_SIZE for the multi-pull button)
	 */
	doPull(count = 1) {
		if (this.doingPull.value) return;

		// never spend more than we have, or more than there are quotes left to give
		count = Math.min(count, this.gatchaPulls.value, Math.max(1, this.unseenQuoteCount()));
		if (count < 1) return;

		this.playSound(this.gatchaWoosh);
		this.gatchaPulls.value -= count;
		this.pullSize.value = count;
		this.doingPull.value = true;

		setTimeout(() => {
			this.bgmPlayer.playGatchaTheme();
		}, 750);

		setTimeout(() => {
			this.hideUI.value = true;
		}, 1000);

		setTimeout(() => {
			this.doingPullCameraAnimation.value = true;
			this.scene.setCamera(this.scene.pullCamera);
			this.pullCameraAnimator.start(() => {

				this.doingPullCameraAnimation.value = false;
				this.scene.setCamera(this.scene.capsuleCamera);

				this.doingCapsuleAnimation.value = true;
				this.capsuleAnimator.start(() => {
					this.doingCapsuleAnimation.value = false;
					this.pickRandomQuotes(this.pullSize.value);
				}, this.pullCameraAnimator.endRoll ?? null); // 2026 pans pass the roll they ended on, older years stay random
			});

		}, 1400);
	}


	/**
	 * Debug helper (used by the hidden pull debug panel): adds pulls so the animation can be tested
	 *
	 * @param {Number} count - how many pulls to add
	 */
	debugAddPulls(count = 1) {
		this.gatchaPulls.value += count;
		this.gatchaUnlocked.value = true;
	}


	/**
	 * Picks a random unseen quote from the gatchaQuotesSeen array & marks it found
	 * (force_first quotes come out before anything else)
	 *
	 * @returns {Object|null} the quote, or null when every quote has been seen
	 */
	pickRandomQuote() {
		const quotes = this.gatchaQuotesSeen.value;
		let quote = quotes.find(quote => quote.force_first && !quote.found);

		if (!quote) {
			const unseenQuotes = quotes.filter(quote => !quote.found);
			quote = unseenQuotes[Math.floor(Math.random() * unseenQuotes.length)];
		}

		if (!quote) return null;

		quote.found = true;
		if (this.gatchaMenuOpen.value === false)
			this.gatchaMenuCount.value++;

		return quote;
	}


	/**
	 * Picks `count` unseen quotes for the end-of-pull screen
	 *
	 * @param {Number} count - how many notes this pull gives
	 */
	pickRandomQuotes(count = 1) {
		const quotes = this.gatchaQuotesSeen.value;

		const picked = [];
		for (let i = 0; i < count; i++) {
			const quote = this.pickRandomQuote();
			if (!quote) break;
			picked.push(quote);
		}

		if (picked.length === 0) return;

		this.gatchaQuotesSeen.value = [...quotes]; // trigger reactivity
		this.pickedQuotes.value = picked;
		this.pickedQuote.value = picked[0];

		this.allGatchaQuotesFound.value = quotes.every(quote => quote.found);

		if (this.allGatchaQuotesFound.value) {
			this.playSound(this.yaySound);
			this.modalManager.showModal('You found all the quotes!', 'Congratulations!');
			this.gatchaPulls.value = 0;
		}
	}


	/**
	 * Completes the gatcha pull sequence & closes the UI / resets variables
	 */
	completePull() {
		this.capsuleAnimator.resetAnimations();
		this.doingPull.value = false;
		this.hideUI.value = false;
		this.scene.setCamera(this.scene.camera);
		this.pickedQuote.value = null;
		this.pickedQuotes.value = [];
		this.pullSize.value = 1;
	}
}