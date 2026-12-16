<!--
	GatchaPullOverlay.vue
	---------------------

	This component will provide some animated elements when a pull is initiated.
-->
<template>

	<!-- this box we'll populate with four "curtains" that spell "P U L L" and animate Reli flying -->
	<div
		class="gatchaPullOverlay"
		:class="{
			'horizontal': stage === STAGE.HORIZONTAL,
			'vertical': stage === STAGE.VERTICAL
		}"
	>

		<!-- curtain 1 -->
		<div class="curtain curtain1">
			<div class="letter">P</div>
		</div>

		<!-- curtain 2 -->
		<div class="curtain curtain2">
			<div class="letter">U</div>
		</div>

		<!-- curtain 3 -->
		<div class="curtain curtain3">
			<div class="letter">L</div>
		</div>

		<!-- curtain 4 -->
		<div class="curtain curtain4">
			<div class="letter">L</div>
		</div>

		<!-- curtain 5 -->
		<div class="curtain curtain5">
			<div class="letter">!</div>
		</div>

		<!-- Reli -->
		<div class="reli">
			<img src="../assets/img/reli_ship.png" alt="Reli" />
		</div>

		<!-- multi-pull: a board of notes laid out in centered rows (5 = row of 3 + 2 under),
			 with Reli pointing at the first note of the last row -->
		<div class="notesBoardWrap" v-if="pickedQuotes.length > 1">
			<div
				ref="boardEl"
				class="notesBoard"
				:style="{ transform: `scale(${boardScale})` }"
			>
				<div
					v-for="(row, rowIndex) in noteRows"
					:key="rowIndex"
					class="noteRow"
				>
					<div
						v-for="note in row"
						:key="note.quote.id"
						class="noteCard"
						:class="{ pointedAt: note.index === pointedIndex }"
						:style="{
							'--tilt': `${note.tilt}deg`,
							'animation-delay': `${0.15 * note.index}s`
						}"
					>
						<div class="quote">{{ note.quote.text }}</div>
						<div class="author">From: {{ note.quote.from }}</div>

						<!-- Reli points at one of the notes -->
						<div v-if="note.index === pointedIndex" class="reliPointing"></div>
					</div>
				</div>

				<div class="boardCloseRow">
					<button @click="gameState.completePull()">Close</button>
				</div>
			</div>
		</div>

		<!-- quote box in the center of the screen -->
		<div class="quoteBox" v-else-if="gameState.pickedQuote.value!=null">
			<div class="quote">{{ gameState.pickedQuote.value.text }}</div>
			<div class="author">From: {{ gameState.pickedQuote.value.from }}</div>
			<div class="closeButtonRow">
				<button @click="gameState.completePull()">Close</button>
			</div>

			<!-- the graphic of reli pointing, a child of the quote box so we can animated it easily -->
			<div class="reliPointing"></div>
		</div>

	</div>
</template>
<script setup>

// vue
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue';

// useful constants for our various stages
const STAGE = {
	START: 0,
	HORIZONTAL: 1,
	VERTICAL: 2,
	END: 3
};

// variable for the stages of the curtain animation
const stage = ref(STAGE.START);

// define some props
const props = defineProps({

	// reference to our current game state
	gameState: Object

});


// --- multi-pull notes board ---

// every note from this pull
const pickedQuotes = computed(() => props.gameState.pickedQuotes?.value ?? []);

// split the notes into centered rows: as few rows as possible with at most 3 per row
// (4 per row once there are more than 6 notes), balanced so 5 -> 3 + 2, 4 -> 2 + 2, 10 -> 4 + 4 + 2
const noteRows = computed(() => {
	const quotes = pickedQuotes.value;
	const maxPerRow = quotes.length <= 6 ? 3 : 4;
	const rowCount = Math.ceil(quotes.length / maxPerRow);
	const perRow = Math.ceil(quotes.length / rowCount);

	const rows = [];
	quotes.forEach((quote, index) => {
		const rowIndex = Math.floor(index / perRow);
		rows[rowIndex] = rows[rowIndex] || [];

		// a small random tilt so the notes look hand-placed
		rows[rowIndex].push({ quote, index, tilt: (Math.random() * 6) - 3 });
	});
	return rows;
});

// Reli points at the first note of the last row; its bottom-left corner is always clear of other notes
const pointedIndex = computed(() => {
	const rows = noteRows.value;
	return rows.length ? rows[rows.length - 1][0].index : -1;
});

// shrink the board to fit the screen when there are lots of notes
const boardEl = ref(null);
const boardScale = ref(1);

function fitBoard() {
	const el = boardEl.value;
	if (!el) return;
	const fitW = (window.innerWidth * 0.9) / el.offsetWidth;
	const fitH = (window.innerHeight * 0.75) / el.offsetHeight;
	boardScale.value = Math.min(1, fitW, fitH);
}

watch(pickedQuotes, async () => {
	await nextTick();
	fitBoard();
});
window.addEventListener('resize', fitBoard);
onBeforeUnmount(() => window.removeEventListener('resize', fitBoard));


// after we mount, immediately kick off the next stage
onMounted(() => {


	// after a short delay, move to the horizontal stage
	setTimeout(() => {
		stage.value = STAGE.HORIZONTAL;
	}, 1);

	// horizontal animation takes 1 second, so start the vertical stage after that
	setTimeout(() => {
		stage.value = STAGE.VERTICAL;
	}, 1200);

});

</script>
<style lang="scss" scoped>

	// rotated box with the P U L L curtains
	.gatchaPullOverlay {

		// always on top
		z-index: 1000;

		// fill screen
		position: fixed;
		inset: -100px -100px -100px -100px;

		// rotate a bit
		transform: rotate(-5deg);

		// the pull curtains
		.curtain {

			// take up 1/5th of the screen horizontally
			width: 20%;
			height: 110%;
			position: absolute;

			// animate in from left
			transition: left 1.3s ease-in-out, top 1s;

			background: rgba(30, 170, 180, 1);

			&:nth-child(odd) {
				background: rgb(6, 149, 159);
			}

			// giant letter
			.letter {

				// force center of curtain
				position: absolute;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);

				// giant font
				font-size: 200px;
				font-weight: bolder;
				color: white;
			}// .letter

			&.curtain1 { left: -20%; top: -5%; }
			&.curtain2 { left: -20%; top: -5%; }
			&.curtain3 { left: -20%; top: -5%; }
			&.curtain4 { left: -20%; top: -5%; }
			&.curtain5 { left: -20%; top: -5%; }

		}// .curtain

		// cute
		.reli {

			width: 20%;
			position: absolute;

			top: 50%;
			left: -20%;
			transform: translateY(-50%) scale(0.5);

			transition: left 1.3s ease-in-out;
		}// .reli

		// first stage - curtains & reli move in left-to-right horizontally
		&.horizontal {
			.curtain1 { left: 0%; }
			.curtain2 { left: 20%; }
			.curtain3 { left: 40%; }
			.curtain4 { left: 60%; }
			.curtain5 { left: 80%; }

			.reli {
				left: 92%;
			}
		}// &.horizontal

		// first stage - curtains & reli move in left-to-right horizontally
		&.vertical {
			.curtain1 { left: 0%;  top:  110%; }
			.curtain2 { left: 20%; top: -110%;}
			.curtain3 { left: 40%; top:  110%; }
			.curtain4 { left: 60%; top: -110%;}
			.curtain5 { left: 80%; top:  110%; }

			.reli {
				left: 92%;
			}
		}// &.horizontal

		.quoteBox {

			// center of the screen
			position: absolute;
			top: 40%;
			left: 50%;
			transform: translate(-50%, -50%) rotate(5deg);

			width: 300px;

			// hand writing font
			font-family: 'Dancing Script', cursive;
			color: rgb(58, 18, 110);

			// semi-transparent box
			background: rgba(255, 255, 255, 1);
			padding: 20px 20px 60px 20px;
			border-radius: 15px;

			// the quote text
			.quote {
				font-size: 20px;
				font-size: italic;
				font-weight: bolder;
				text-align: center;
			}// .quote

			// author style
			.author {
				font-size: 15px;
				font-style: italic;
				text-align: right;
				margin-top: 10px;
			}// .author

			// the row on the button holding the button
			.closeButtonRow {

				position: absolute;
				inset: auto 0px 0px 0px;
				height: 45px;

				text-align: center;

				// make the button look nice
				button {
					background: rgb(58, 18, 110);
					color: white;
					font-size: 20px;
					font-weight: bolder;
					padding: 5px 10px;
					border-radius: 10px;
					cursor: pointer;
					transition: background 0.5s;

				}// button

			}// .closeButtonRow

			// reli pointing graphic
			.reliPointing {

				// position bottom left of the quote box
				position: absolute;
				bottom: -1380px;
				left: -5%;
				transform: translate(-50%, -50%);

				// pointy reli
				background: url('../assets/img/reli_pointing.png') no-repeat;
				background-size: contain;
				width: 100px;
				height: 100px;

				// background: white !important;
				width: 300px;
				height: 300px;

				// animate in
				transition: bottom 1s ease;

				&.show {
					bottom: 380px;
				}

				// animate bottom from -1380px to 380px using keyframes, no repeat
				animation: reliPointing 1s ease forwards;


			}// .reliPointing

			// keyframes for the reli pointing animation
			@keyframes reliPointing {
				0% { bottom: -1380px; }
				100% { bottom: -380px; }
			}// @keyframes reliPointing

		}// .quoteBox

		// multi-pull: covers the screen and centers the board (counter-rotated so it sits level)
		.notesBoardWrap {
			position: absolute;
			inset: 0px;
			display: flex;
			align-items: center;
			justify-content: center;
			transform: rotate(5deg);
			pointer-events: none;

			.notesBoard {
				pointer-events: initial;
				display: flex;
				flex-direction: column;
				align-items: center;
				gap: 22px;
				transform-origin: center center;
			}

			.noteRow {
				display: flex;
				justify-content: center;
				gap: 22px;
			}

			// one note out of the capsule
			.noteCard {
				position: relative;
				width: 250px;
				box-sizing: border-box;

				font-family: 'Dancing Script', cursive;
				color: rgb(58, 18, 110);
				background: white;
				padding: 18px 18px 16px 18px;
				border-radius: 15px;
				box-shadow: 0px 6px 18px rgba(0, 0, 0, 0.25);

				// pop in one after another
				opacity: 0;
				transform: rotate(var(--tilt)) scale(0.6);
				animation: notePop 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;

				.quote {
					font-size: 18px;
					font-weight: bolder;
					text-align: center;
					overflow-wrap: anywhere;
				}

				.author {
					font-size: 14px;
					font-style: italic;
					text-align: right;
					margin-top: 10px;
				}

				// the note Reli is pointing at gets a glow
				&.pointedAt {
					z-index: 1;
					box-shadow: 0px 0px 0px 4px rgb(255, 120, 200), 0px 6px 18px rgba(0, 0, 0, 0.25);
				}

				// same pointy Reli as the single pull, sitting off the note's bottom-left corner
				.reliPointing {
					position: absolute;
					left: -5%;
					bottom: -1380px;
					width: 240px;
					height: 240px;
					transform: translate(-50%, -50%);
					background: url('../assets/img/reli_pointing.png') no-repeat;
					background-size: contain;
					pointer-events: none;
					animation: reliPointingMulti 1s ease forwards;
					animation-delay: 0.6s;
				}
			}// .noteCard

			.boardCloseRow {
				text-align: center;

				button {
					background: rgb(58, 18, 110);
					color: white;
					font-size: 20px;
					font-weight: bolder;
					padding: 5px 14px;
					border-radius: 10px;
					cursor: pointer;
				}
			}

			@keyframes notePop {
				0% { opacity: 0; transform: rotate(var(--tilt)) scale(0.6); }
				100% { opacity: 1; transform: rotate(var(--tilt)) scale(1); }
			}

			@keyframes reliPointingMulti {
				0% { bottom: -1380px; }
				100% { bottom: -300px; }
			}

		}// .notesBoardWrap

	}// .gatchaPullOverlay

</style>
