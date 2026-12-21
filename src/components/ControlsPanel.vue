<template>
	<div class="controlsBox">

		<img src="../assets/img/control_icons.png" class="controlsImage"/>

		<div class="row row_1"><span>Left Mouse</span> to Rotate</div>
		<div class="row row_2"><span>Scroll</span> to Zoom In/Out</div>
		<div class="row row_3"><span>Right Mouse</span> to Pan</div>

		<div class="audioRow">
			<div class="sliderContainer">
				<label>Vol:</label>
				<input
					type="range"
					min="0" max="1" step="0.01"
					v-model="volume"
					@input="updateVolume"
				>
			</div>
			<div class="muteContainer">
				<label>
					<input
						type="checkbox"
						v-model="muted"
						@change="updateMute"
					> Mute
				</label>
			</div>
		</div>

		<div class="row row_4 creditsRow">
			<span @click="showCredits">Credits</span>
		</div>

		<CreditsRoll :open="creditsOpen" @close="creditsOpen = false" />
	</div>
</template>

<script setup>
import { ref } from 'vue';
import CreditsRoll from './CreditsRoll.vue';

const props = defineProps({
	modalManager: Object,
	bgmPlayer: Object
});

// Audio State
const volume = ref(0.75);
const muted = ref(false);

// Actions
function updateVolume() {
	if(props.bgmPlayer) {
		props.bgmPlayer.setVolume(volume.value);
	}
}

function updateMute() {
	if(props.bgmPlayer) {
		props.bgmPlayer.toggleMute(muted.value);
	}
}

// credits roll (CreditsRoll.vue, covers every year)
const creditsOpen = ref(false);
const showCredits = () => {
	creditsOpen.value = true;
};
</script>

<style lang="scss" scoped>
.controlsBox {
	position: fixed;
	bottom: 30px;
	right: 30px;
	width: 215px;
	height: 230px;

	background: rgba(0, 0, 0, 0.3);
	backdrop-filter: blur(5px);
	color: white;
	padding: 10px;
	border-radius: 15px;

	.controlsImage {
		position: absolute;
		left: 10px;
		top: 10px;
		width: 40px;
		height: 160px;
	}

	.row {
		position: absolute;
		left: 60px;
		font-weight: bolder;
		font-size: 14px;
		span { color: #2ECDB5;}
		&.row_1 { top: 25px; }
		&.row_2 { top: 80px; }
		&.row_3 { top: 135px; }

		&.row_4 {
			top: auto;
			bottom: 10px;
			left: 0;
			right: 0;
			text-align: center;
			opacity: 0.7;
			cursor: pointer;
			&:hover { opacity: 1; }
			span { color: white; text-decoration: underline; }
		}
	}

	.audioRow {
		position: absolute;
		top: 175px;
		left: 10px;
		right: 10px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 12px;

		.sliderContainer {
			margin-left: 10px;
			display: flex;
			align-items: center;
			gap: 5px;
			input[type=range] {
				width: 80px;
				cursor: pointer;
				accent-color: #2ECDB5;
			}
		}

		.muteContainer {
			cursor: pointer;
			input {
				cursor: pointer;
				accent-color: #2ECDB5;
				outline: #2ECDB5 2px solid;

			}
			margin-right: 30px;
		}
	}
}
</style>