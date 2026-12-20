<!--
	GatchaButton.vue
	----------------

	Button used for pulls.
	It also shows the number of pulls left.

	With pullSize > 1 it becomes the smaller multi-pull button under the main one:
	it only slides in while the player can afford a full multi-pull, and spends
	pullSize pulls in one animation.
-->
<template>

	<!-- outer box we'll use to build the button inside of -->
	<!-- both buttons zip off screen while a pull is playing (gatchaEnabled goes false) -->
	<div
		class="gatchaButtonBox"
		:class="{
			'multi': isMulti,
			'noPullsLeft': !isMulti && gameState.gatchaPulls.value === 0,
			'gatchaEnabled': !gameState.doingPull.value && (isMulti ? canMultiPull : gameState.gatchaUnlocked.value)
		}"
		:title="isMulti ? `Spend ${pullSize} pulls at once!` : 'Lets gooooooooo!'"
		@click="onClick"
	>

		<!-- this layer will be the "shadow" for the button top -->
		<div class="shadow">

			<!-- the top of the button that's lighter in color -->
			<div class="top">

				<!-- the text -->
				<div class="text">
					{{ isMulti ? `Pull x${pullSize}!` : 'Pull!' }}
				</div>

				<!-- the number of pulls left -->
				<div
					class="pullsLeft"
					:class="{ 'noPullsLeft': gameState.gatchaPulls.value === 0 }"
				>
					<template v-if="isMulti">Spends {{ pullSize }} pulls</template>
					<template v-else>Pulls Left: {{ gameState.gatchaPulls.value }}</template>
				</div>
			</div>

		</div>

	</div>
</template>
<script setup>

// vue
import { computed } from 'vue';

// define some props
const props = defineProps({

	// reference to our current game state
	gameState: Object,

	// how many pulls one click spends (1 = the normal button)
	pullSize: {
		type: Number,
		default: 1
	}

});

// true for the multi-pull variant
const isMulti = computed(() => props.pullSize > 1);

// multi-pull only shows while there are enough pulls & unseen quotes for a full set
const canMultiPull = computed(() => isMulti.value && props.gameState.canMultiPull());

function onClick() {
	if (isMulti.value && !canMultiPull.value) return;
	props.gameState.doPull(props.pullSize);
}

</script>
<style lang="scss" scoped>

	// fix on top right of the screen
	.gatchaButtonBox {

		// fixed on top right
		position: absolute;
		right: 30px;

		// we will hide off screen until gatcha is enabled
		top: -150px;
		transition: top 0.3s ease;

		&.gatchaEnabled {
			top: 30px;
		}

		// fixed size
		width: 300px;
		height: 130px;


		// mega mind: no pulls?
		&.noPullsLeft {
			pointer-events: none;

			background: black;
			border-radius: 20px;

			.shadow {
				opacity: 0.7;
			}
		}// &.noPullsLeft


		// style our shadow div
		.shadow {

			// fixed on the bottom-right of our outer gatchaButtonBox
			position: absolute;
			bottom: 0px;
			right: 0px;
			width: 300px;
			height: 130px;

			// purple rectangle
			background: rgb(85, 10, 160);
			border-radius: 25px;
			border: 3px solid rgba(255, 255, 255, 0.7);

			// allow nothing to escape
			overflow: hidden;

			// appear clickable to user
			cursor: pointer;

			// the top of the button
			.top {

				// fixed on the top-left
				position: absolute;
				top: 5px;
				left: 5px;
				width: 285px;
				height: 110px;

				background: rgb(163, 113, 255);
				border-radius: 18px 18px 20px 18px;

				// the pull text
				.text {
					position: absolute;
					inset: 7px 0px 0px 0px;

					color: rgb(255, 84, 192);
					color: #fcd9f7;
					font-size: 60px;
					font-weight: bolder;
					font-style: italic;
					text-align: center;

				}// t.ext

				// the remaining pulls count
				.pullsLeft {

					// bottom center
					position: absolute;
					inset: auto 0px 0px 0px;
					height: 30px;

					color: rgb(255, 255, 255);
					font-size: 20px;
					font-weight: bold;
					font-style: italic;
					text-align: center;
					opacity: 0.7;

					// no pulls left
					&.noPullsLeft {
						color: rgba(0, 0, 0, 0.3);
					}

				}// .pullsLeft

			}// .top

		}// .shadow

		&:hover {

			// make the button look like it's being pressed
			.top {
				background: rgb(191, 160, 248);
			}
		}

		&:active {

			.shadow {
				width: 295px;
				height: 120px;
			}
		}

		// smaller multi-pull button that tucks in under the main one
		&.multi {
			top: -150px;
			right: 55px;
			width: 250px;
			height: 85px;
			transform: scale(1);

			&.gatchaEnabled {
				top: 175px;
			}

			.shadow {
				width: 250px;
				height: 85px;
				background: rgb(160, 20, 110);
				border-radius: 20px;

				.top {
					top: 4px;
					left: 4px;
					width: 236px;
					height: 70px;
					background: rgb(255, 120, 200);
					border-radius: 15px 15px 17px 15px;

					.text {
						inset: 2px 0px 0px 0px;
						font-size: 36px;
						color: white;
						text-shadow: 0px 2px 0px rgb(160, 20, 110);
					}

					.pullsLeft {
						height: 24px;
						font-size: 15px;
					}
				}
			}

			&:hover .top {
				background: rgb(255, 160, 220);
			}

			&:active .shadow {
				width: 246px;
				height: 79px;
			}
		}// &.multi

	}// .gatchaButtonBox

</style>
