<!--
	CreditsRoll.vue
	---------------

	Film-style credits: a dimmed overlay over the whole screen with the credits rolling up it.
	Replaces the old chain of credit popups (2026-12-21) and covers every year.

	- rolls up on its own until the last line has gone off the top, then fades out; mouse wheel / touch / dragging the scrollbar takes over, and it picks
	  up rolling again a few seconds after you stop
	- closes with the × button, Esc, or a click on the dimmed area outside the credits
	- quote contributors come from Data.js, grouped by year (newest first)
-->
<template>
	<Teleport to="body">
		<Transition name="creditsFade">
			<div v-if="open" class="creditsOverlay" @wheel.stop>

				<button class="closeBtn" @click="close" title="Close (Esc)">×</button>

				<div
					ref="scroller"
					class="scroller"
					@wheel="userScrolled"
					@touchstart="userScrolled"
					@pointerdown="userScrolled"
					@click.self="clickedOutside"
				>
					<div class="roll" @click.stop>

						<h1>Credits</h1>

						<section>
							<h2>Programming &amp; 3D Modeling</h2>
							<p class="name">Greg Miller</p>
							<p class="aka">Orokro / RlySrsBiz</p>
							<p class="links">
								<a href="http://gmiller.net" target="_blank" rel="noopener">gmiller.net</a>
								<a href="https://x.com/RlySrsBiz" target="_blank" rel="noopener">@RlySrsBiz</a>
							</p>
						</section>

						<section>
							<h2>Music</h2>
							<p class="name">ZbotZero</p>
							<p class="links">
								<a href="https://discord.com/invite/yZyNufZcAh" target="_blank" rel="noopener">Discord Server</a>
								<a href="https://soundcloud.com/zbotzero" target="_blank" rel="noopener">SoundCloud</a>
								<a href="https://www.youtube.com/@ZbotZero" target="_blank" rel="noopener">YouTube</a>
							</p>
						</section>

						<section>
							<h2>Additional Art</h2>
							<p>2D/3D assets modeled by Greg Miller</p>
							<p>Additional models from Free3D &amp; Sketchfab</p>
						</section>

						<section>
							<h2>Quotes &amp; Wishes</h2>
							<p class="sub">Thanks to everyone who contributed</p>
							<div v-for="y in contributors" :key="y.year" class="yearBlock">
								<h3>{{ y.year }}</h3>
								<div class="names">
									<span v-for="n in y.names" :key="n">{{ n }}</span>
								</div>
							</div>
							<p v-if="hasAnonymous" class="sub">...and everyone who stayed anonymous</p>
						</section>

						<section class="end">
							<p class="thanks">Thanks for playing!</p>
							<p class="sub">Merry Christmas &amp; Happy New Year</p>
						</section>

					</div>
				</div>
			</div>
		</Transition>
	</Teleport>
</template>
<script setup>

// vue
import { ref, computed, watch, nextTick, onBeforeUnmount } from 'vue';

// app
import { levels } from '@/classes/Data';

const props = defineProps({
	open: { type: Boolean, default: false },
});
const emit = defineEmits(['close']);

// roll speed (pixels per second) & how long after the player scrolls before it rolls on its own again
const ROLL_SPEED = 45;
const RESUME_AFTER_MS = 3000;

// names that mean "no name given"
const ANON = /^(anonymous|anon|n\/a|none|-|)$/i;

// contributors per year, newest year first, each name once (case-insensitive)
const contributors = computed(() => Object.keys(levels)
	.sort((a, b) => b.localeCompare(a))
	.map(year => {
		const seen = new Set();
		const names = [];
		(levels[year].quotes || []).forEach(q => {
			const n = (q.from || '').trim();
			if (ANON.test(n) || seen.has(n.toLowerCase())) return;
			seen.add(n.toLowerCase());
			names.push(n);
		});
		return { year, names };
	})
	.filter(y => y.names.length));
const hasAnonymous = computed(() => Object.values(levels)
	.some(l => (l.quotes || []).some(q => ANON.test((q.from || '').trim()))));

// auto roll
const scroller = ref(null);
let raf = 0, lastT = 0, pos = 0, pausedUntil = 0, closeTimer = 0;

function tick(t) {
	const el = scroller.value;
	if (!el) return;
	const dt = lastT ? Math.min(0.1, (t - lastT) / 1000) : 0;
	lastT = t;
	if (performance.now() >= pausedUntil) {
		// pick up from wherever the player left it
		if (Math.abs(el.scrollTop - pos) > 2) pos = el.scrollTop;
		const end = el.scrollHeight - el.clientHeight;
		pos = Math.min(pos + ROLL_SPEED * dt, end);
		el.scrollTop = pos;

		// rolled all the way off the top: fade out
		if (pos >= end - 1 && !closeTimer)
			closeTimer = setTimeout(close, 800);
	}
	raf = requestAnimationFrame(tick);
}

function userScrolled() {
	pausedUntil = performance.now() + RESUME_AFTER_MS;
}

// a click on the dimmed area beside the credits closes them (but not a click on the scrollbar)
function clickedOutside(e) {
	if (e.offsetX <= e.currentTarget.clientWidth) close();
}

function close() {
	emit('close');
}

function onKey(e) {
	if (e.key === 'Escape') close();
}

function stop() {
	clearTimeout(closeTimer);
	closeTimer = 0;
	cancelAnimationFrame(raf);
	raf = 0;
	window.removeEventListener('keydown', onKey);
}

watch(() => props.open, async (isOpen) => {
	stop();
	if (!isOpen) return;
	await nextTick();
	pos = 0; lastT = 0; pausedUntil = 0;
	if (scroller.value) scroller.value.scrollTop = 0;
	window.addEventListener('keydown', onKey);
	raf = requestAnimationFrame(tick);
}, { immediate: true });

onBeforeUnmount(stop);

</script>
<style lang="scss" scoped>

	.creditsOverlay {
		position: fixed;
		inset: 0;
		z-index: 5000;
		background: rgba(0, 0, 0, 0.72);
		backdrop-filter: blur(4px);
		color: #EFEFEF;
		font-family: 'Roboto', sans-serif;
		pointer-events: initial;
	}

	.closeBtn {
		position: absolute;
		top: 16px;
		right: 20px;
		z-index: 1;
		width: 44px;
		height: 44px;
		border: none;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.12);
		color: white;
		font-size: 30px;
		line-height: 44px;
		cursor: pointer;
		&:hover { background: rgba(255, 255, 255, 0.25); }
	}

	// the scrolling area fills the screen; the roll starts below the bottom edge and ends off the top
	.scroller {
		position: absolute;
		inset: 0;
		overflow-y: auto;
		overscroll-behavior: contain;

		// thin, subtle scrollbar
		scrollbar-width: thin;
		scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
	}

	.roll {
		width: min(600px, calc(100vw - 40px));
		margin: 0 auto;
		padding: 85vh 0 100vh;	// starts below the screen, and rolls on until the last line has left the top
		text-align: center;

		h1 {
			font-size: clamp(36px, 6vw, 56px);
			margin: 0 0 60px;
			color: rgb(23, 212, 241);
		}

		section {
			margin-bottom: 70px;
		}

		h2 {
			font-size: clamp(14px, 2vw, 18px);
			font-weight: normal;
			letter-spacing: 0.2em;
			text-transform: uppercase;
			color: rgb(23, 212, 241);
			margin: 0 0 14px;
		}

		h3 {
			font-size: 20px;
			margin: 26px 0 10px;
			color: #2ECDB5;
		}

		p {
			margin: 6px 0;
			font-size: clamp(16px, 2.4vw, 22px);
		}
		.name { font-size: clamp(24px, 4vw, 34px); font-weight: bold; }
		.aka, .sub { opacity: 0.7; }

		.links {
			display: flex;
			justify-content: center;
			flex-wrap: wrap;
			gap: 8px 22px;
			margin-top: 12px;
			a { color: white; }
		}

		.names {
			display: flex;
			flex-wrap: wrap;
			justify-content: center;
			gap: 6px 22px;
			font-size: clamp(15px, 2.2vw, 19px);
		}

		.end .thanks {
			font-size: clamp(28px, 5vw, 42px);
			font-weight: bold;
		}
	}

	.creditsFade-enter-active, .creditsFade-leave-active { transition: opacity 0.4s; }
	.creditsFade-enter-from, .creditsFade-leave-to { opacity: 0; }

</style>
