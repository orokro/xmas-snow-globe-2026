<!--
	BackgroundLayers.vue
	--------------------

	This file will provide some background graphics that will fill the screen and live behind the ThreeJS renderer.
	Some of these backgrounds may be animated on and off depending on the state of the game.
-->
<template>

	<!-- main outer-wrapper that will be full screen and hold all our BG layers -->
	<div class="bgLayers">

		<!-- base layer will be a gradient, we'll mix a pattern on later -->
		<div class="gradientLayer" :style="{ background: bgConfig.gradient }"></div>

		<!-- gatcha layer - random party colors during a pull. Sits under the pattern and covers the
			 year's gradient, so the colors come out equally varied in every year -->
		<div
			v-if="showPartyColors"
			class="gatchaLayer"
			:style="{ background: partyGradient }"
		></div>

		<!-- this layer will use CSS-blending mix-modes to blend a texture over the gradient -->
		<div class="imageLayer"></div>

		<!-- black fade for when we just have the present -->
		<div
			class="blackFade"
			:class="{hide: shouldShowBlackFade == false }"
		></div>
	</div>

</template>
<script setup>

// vue
import { ref, computed, watch, onBeforeUnmount } from 'vue';

// app
import { Game } from '../classes/Game';
import { levels } from '../classes/Data';

// define some props
const props = defineProps({

	// reference to our current game state
	gameState: Object

});

// Get current background config
const bgConfig = computed(() => {
	const key = props.gameState.currentLevelKey.value;
	return levels[key].background;
});

// computed method to see if we should show the black fade
const shouldShowBlackFade = computed(() => {

	const gameIsLoading = props.gameState.mode.value == Game.MODE.LOADING;
	const gameIsUnpacking = props.gameState.mode.value == Game.MODE.UNPACKING;
	return gameIsLoading || gameIsUnpacking;
});


// --- party colors during a gatcha pull ---

// how long each color stays up
const PARTY_COLOR_MS = 250;

// hues to pick from, spaced so each one reads as a different color
// (red, orange, gold, lime, green, mint, cyan, sky, blue, purple, magenta, pink)
const PARTY_HUES = [0, 24, 46, 75, 125, 160, 185, 208, 235, 270, 300, 332];

// back-to-back colors should be at least this many degrees apart
const MIN_HUE_STEP = 60;

const showPartyColors = computed(() =>
	props.gameState.doingCapsuleAnimation.value || props.gameState.doingPullCameraAnimation.value
);

const partyGradient = ref('');
let partyTimer = null;
let hueBag = [];
let lastHue = null;

const randomBetween = (min, max) => min + Math.random() * (max - min);

// distance between two hues around the color wheel
const hueDistance = (a, b) => {
	const d = Math.abs(a - b) % 360;
	return Math.min(d, 360 - d);
};

// draw hues from a bag so every color shows up before any repeats
function nextHue() {
	if (hueBag.length === 0) hueBag = [...PARTY_HUES];

	// (if only similar hues are left in the bag, just take one of those)
	const farEnough = hueBag.filter(hue => lastHue === null || hueDistance(hue, lastHue) >= MIN_HUE_STEP);
	const choices = farEnough.length ? farEnough : hueBag;
	const hue = choices[Math.floor(Math.random() * choices.length)];

	hueBag.splice(hueBag.indexOf(hue), 1);
	lastHue = hue;
	return hue;
}

// a two-tone gradient: the picked hue, sliding into a nearby one, at a random angle
function nextPartyColor() {
	const hue = nextHue() + randomBetween(-6, 6);
	const hue2 = hue + randomBetween(20, 50) * (Math.random() < 0.5 ? -1 : 1);
	const color = `hsl(${hue}, ${randomBetween(75, 100)}%, ${randomBetween(48, 62)}%)`;
	const color2 = `hsl(${hue2}, ${randomBetween(75, 100)}%, ${randomBetween(36, 50)}%)`;
	partyGradient.value = `linear-gradient(${randomBetween(0, 360)}deg, ${color} 0%, ${color2} 100%)`;
}

function stopPartyColors() {
	clearInterval(partyTimer);
	partyTimer = null;
}

watch(showPartyColors, (show) => {
	stopPartyColors();
	if (!show) return;
	nextPartyColor();
	partyTimer = setInterval(nextPartyColor, PARTY_COLOR_MS);
}, { immediate: true });

onBeforeUnmount(stopPartyColors);

</script>
<style lang="scss" scoped>

	// main outer layer, that will fill the screen
	.bgLayers {

		// fill screen space, with black bg as default
		position: fixed;
		inset: 0px 0px 0px 0px;

		// black bg
		background: black;


		// the purple gradient
		.gradientLayer {

			// fill parent with purple gradient
			position: absolute;
			inset: 0px 0px 0px 0px;

			// purple gradient
			background: linear-gradient(180deg, #4E2A77 0%, #1A1A3A 100%);

		}// .gradientLayer


		// the Reli xmas themed image layer
		.imageLayer {

			// fill parent with image
			position: absolute;
			inset: 0px 0px 0px 0px;

			// image, with repeat mode one
			background: url('../assets/img/reli_xmas_bg_pattern.png') no-repeat center center;
			background-repeat: repeat;

			// blend mode
			mix-blend-mode: overlay;

		}// .imageLayer

		// the party colors layer (its background is set from the script)
		.gatchaLayer {

			// fill parent
			position: absolute;
			inset: 0px 0px 0px 0px;

		}// .gatchaLayer

		// black fade for when we just have the present
		.blackFade {

			// fill parent with black
			position: absolute;
			inset: 0px 0px 0px 0px;

			// black bg
			background: rgb(29, 29, 29);

			// fade in/out
			transition: opacity 2s;

			// hide by default
			opacity: 1;

			// show when we're unpacking
			&.hide {
				opacity: 0;
			}

		}// .blackFade

	}// .bgLayers

</style>
