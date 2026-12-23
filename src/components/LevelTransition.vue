<template>
	<div
		class="levelTransition"
		:class="{
			'active': active,
			'goLeft': direction === 'left',
			'goRight': direction === 'right'
		}"
	>
		<div class="transitionShape" :style="themeStyle">

			<div class="content">

				<!-- drawn around 0,0 so it spins on its exact center (a ❄ glyph sits off-center in its text box) -->
				<svg class="snowflake" viewBox="-50 -50 100 100" aria-hidden="true">
					<g
						v-for="arm in 6"
						:key="arm"
						:transform="`rotate(${arm * 60})`"
					>
						<path d="M0 0V-45M-11 -41L0 -30L11 -41M-13 -27L0 -14L13 -27" />
					</g>
				</svg>

				<div class="loadingText">
					Traveling to {{ targetYear }}...
				</div>

			</div>
		</div>
	</div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
	active: Boolean,
	direction: String, // 'left' or 'right'
	targetYear: String
});

// Calculate the background style based on the target year
const themeStyle = computed(() => {
	if (props.targetYear === '2026') {
		// Peach Gradient for 2026
		return {
			background: 'radial-gradient(circle, #FFD8BE 0%, #E8866A 100%)',
			boxShadow: '0 0 50px #FFB894'
		};
	} else if (props.targetYear === '2025') {
		// Warm Orange/Red Gradient for 2025
		return {
			background: 'radial-gradient(circle, rgb(184, 236, 63) 0%,rgb(8, 56, 22) 100%)',
			boxShadow: '0 0 50px #ff8e42' // Internal glow effect
		};
	} else {
		// Deep Purple/Blue Gradient for 2024
		return {
			background: 'radial-gradient(circle, #a16eff 0%, #2f105e 100%)',
			boxShadow: '0 0 50px #a16eff'
		};
	}
});
</script>

<style lang="scss" scoped>
.levelTransition {
	position: fixed;
	inset: 0;
	pointer-events: none;
	z-index: 9999;
	overflow: hidden;

	// The expanding portal shape
	.transitionShape {
		position: absolute;
		top: 50%;

		// Start small (button size)
		width: 100px;
		height: 100px;

		// Smooth animation for the expansion
		transition: all 1.0s cubic-bezier(0.68, -0.55, 0.27, 1.55); // Bouncy easing

		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;

		transform: translateY(-50%) scale(1);

		// Hide content initially
		.content {
			opacity: 0;
			transition: opacity 0.3s ease;
			text-align: center;
			color: white;
		}
	}

	// === LEFT ARROW STATE (Go to an earlier year) ===
	&.goLeft .transitionShape {
		left: 20px;
		// Triangle pointing Left
		clip-path: polygon(100% 0, 0 50%, 100% 100%);
	}

	// === RIGHT ARROW STATE (Go to a later year) ===
	&.goRight .transitionShape {
		right: 20px;
		// Triangle pointing Right
		clip-path: polygon(0 0, 100% 50%, 0 100%);
	}

	// === ACTIVE EXPANDED STATE ===
	&.active {
		pointer-events: all;

		.transitionShape {
			// Expand to cover the whole screen massively
			width: 250vmax;
			height: 250vmax;

			// Morph into a circle (The Portal)
			clip-path: circle(100% at 50% 50%);

            // Force Center screen
            left: 50% !important;
            right: auto !important;
            transform: translate(-50%, -50%);
		}

		// Reveal content once expanded
		.content {
			opacity: 1;
			// Delay showing text slightly so it pops in after expansion
			transition-delay: 0.4s;
		}

		.snowflake {
			display: block;
			width: 80px;
			height: 80px;
			margin: 0 auto 30px;
			fill: none;
			stroke: currentColor;
			stroke-width: 5;
			stroke-linecap: round;
			stroke-linejoin: round;
			transform-origin: 50% 50%;
			animation: spin 3s linear infinite;
			filter: drop-shadow(0 0 5px rgba(255,255,255,0.5));
		}

		.loadingText {
			font-family: 'Dancing Script', cursive; // Use your fancy font
			font-size: 40px;
			font-weight: bold;
			text-shadow: 0 2px 4px rgba(0,0,0,0.3);
		}
	}
}

// Simple spin animation for the snowflake
@keyframes spin {
	0% { transform: rotate(0deg); }
	100% { transform: rotate(360deg); }
}
</style>