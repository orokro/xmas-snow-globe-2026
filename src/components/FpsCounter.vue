<!--
	FpsCounter.vue
	--------------

	Small frames-per-second readout (top right). Toggle with ~ (Shift + the ` key; plain ` is still
	the pull debug panel), or start with it on via ?fps in the URL. Works in shared builds too.
	Shows the average FPS over the last half second, plus the slowest frame in that window.
	Its frame counting only runs while it's visible.
	With ?autores it also shows the current render resolution (see AutoResolution.js).
-->
<template>
	<div v-if="visible" class="fpsCounter" :class="tier">
		<strong>{{ fps }}</strong> fps
		<span class="worst">{{ worstMs }} ms max</span>
		<span v-if="autoRes.enabled" class="worst">res {{ Math.round(autoRes.scale * 100) }}%{{ autoRes.gaveUp ? ' (auto off)' : '' }}</span>
	</div>
</template>
<script setup>

// vue
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';

// app
import { autoResolutionState as autoRes } from '../classes/AutoResolution';

const visible = ref(new URLSearchParams(window.location.search).has('fps'));
const fps = ref(0);
const worstMs = ref(0);

// colour: green 55+, yellow 30+, red below
const tier = computed(() => fps.value >= 55 ? 'good' : fps.value >= 30 ? 'ok' : 'bad');

let raf = 0, frames = 0, windowStart = 0, last = 0, worst = 0;
function tick(t) {
	if (last) worst = Math.max(worst, t - last);
	last = t;
	frames++;
	if (!windowStart) windowStart = t;
	if (t - windowStart >= 500) {
		fps.value = Math.round(frames * 1000 / (t - windowStart));
		worstMs.value = Math.round(worst);
		frames = 0; worst = 0; windowStart = t;
	}
	raf = requestAnimationFrame(tick);
}
function start() {
	frames = 0; windowStart = 0; last = 0; worst = 0;
	raf = requestAnimationFrame(tick);
}
function stop() {
	cancelAnimationFrame(raf);
	raf = 0;
}
watch(visible, v => v ? start() : stop());

function onKey(e) {
	if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) return;
	if (e.key === '~' && !e.repeat)
		visible.value = !visible.value;
}
onMounted(() => {
	window.addEventListener('keydown', onKey);
	if (visible.value) start();
});
onBeforeUnmount(() => {
	window.removeEventListener('keydown', onKey);
	stop();
});

</script>
<style lang="scss" scoped>

	.fpsCounter {
		position: fixed;
		top: 8px;
		right: 8px;
		z-index: 6000;
		padding: 3px 8px;
		border-radius: 4px;
		background: rgba(0, 0, 0, 0.6);
		font: 12px/1.4 monospace;
		pointer-events: none;

		strong { font-size: 14px; }
		.worst { margin-left: 6px; opacity: 0.7; color: white; }

		&.good { color: #6f6; }
		&.ok { color: #fd5; }
		&.bad { color: #f66; }
	}

</style>
