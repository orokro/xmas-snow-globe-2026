<!--
	VignetteLayer.vue
	-----------------

	A darkened edge over the whole view (CSS background + 3D globe), drawn under the game UI.
	Dialed in from the lighting debug panel (?lightdebug), see LightingSettings.js.
-->
<template>
	<div v-if="s.vignetteStrength > 0" class="vignetteLayer" :style="{ background }"></div>
</template>
<script setup>

// vue
import { computed } from 'vue';

// app
import { lightingSettings } from '../classes/LightingSettings';

const s = lightingSettings;

// '#rrggbb' + alpha -> 'rgba(r, g, b, a)'
function rgba(hex, a) {
	const n = parseInt((hex || '#000000').slice(1), 16) || 0;
	return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

// transparent in the middle, fading to the vignette colour from `size` over `softness` (100% = the corners)
const background = computed(() => {
	const start = Math.max(0, Math.min(1, s.vignetteSize)) * 100;
	const end = start + Math.max(0.01, s.vignetteSoftness) * 100;
	return `radial-gradient(ellipse at center, ${rgba(s.vignetteColor, 0)} ${start}%, ${rgba(s.vignetteColor, s.vignetteStrength)} ${end}%)`;
});

</script>
<style lang="scss" scoped>

	.vignetteLayer {
		position: fixed;
		inset: 0px;
		pointer-events: none;
	}

</style>
