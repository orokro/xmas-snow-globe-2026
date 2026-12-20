<!--
	PullDebugPanel.vue
	------------------

	Hidden debug panel for tuning the 2026 pull camera (PullPanAnimator.js).

	It's hidden by default. Show it with ?pulldebug in the URL, or (in dev only) toggle it
	with the backtick (`) key. It only appears on years that use the pan animation.
	Changes are saved to localStorage (see PullPanSettings.js) and apply on the next pull.
-->
<template>
	<div v-if="visible && usesPans" class="pullDebugPanel" @pointerdown.stop @wheel.stop>

		<div class="header">
			<strong>Pull camera debug</strong>
			<button @click="collapsed = !collapsed">{{ collapsed ? '+' : '−' }}</button>
			<button @click="visible = false">×</button>
		</div>

		<div v-show="!collapsed" class="body">

			<div class="row">
				<label>Mode 1</label>
				<label class="radio"><input type="radio" value="speed" v-model="s.mode1Strategy" /> camera speed</label>
				<label class="radio"><input type="radio" value="count" v-model="s.mode1Strategy" /> pan count</label>
			</div>

			<div class="row" :class="{ dim: s.mode1Strategy !== 'count' }">
				<label>Mode 1 pans</label>
				<input type="range" min="0" max="6" step="1" v-model.number="s.panCount" />
				<span>{{ s.panCount }}</span>
			</div>

			<div class="row">
				<label>Camera speed</label>
				<input type="range" min="0.5" max="15" step="0.1" v-model.number="s.cameraSpeed" />
				<span>{{ s.cameraSpeed.toFixed(1) }} u/s</span>
			</div>

			<div class="row">
				<label>Speed by distance</label>
				<input type="range" min="0" max="1.5" step="0.05" v-model.number="s.distanceScaling" />
				<span>{{ Math.round(s.distanceScaling * 100) }}%</span>
			</div>

			<div class="row" :class="{ dim: s.mode1Strategy !== 'speed' }">
				<label>Mode 2 wiggle</label>
				<input type="range" min="0" max="0.75" step="0.01" v-model.number="s.mode2Wiggle" />
				<span>±{{ Math.round(s.mode2Wiggle * 100) }}%</span>
			</div>

			<div class="row">
				<label>Peak zoom out</label>
				<input type="range" min="1" max="5" step="0.05" v-model.number="s.peakZoom" />
				<span>{{ s.peakZoom.toFixed(2) }} × r</span>
			</div>

			<div class="row">
				<label>Face center at peak</label>
				<input type="range" min="0" max="1" step="0.05" v-model.number="s.centerBias" />
				<span>{{ Math.round(s.centerBias * 100) }}%</span>
			</div>

			<div class="row">
				<label>Random roll</label>
				<input type="range" min="0" max="25" step="1" v-model.number="s.rollJitter" />
				<span>±{{ s.rollJitter }}°</span>
			</div>

			<div class="row">
				<label>Rumble starts</label>
				<input type="range" min="0" max="0.99" step="0.01" v-model.number="s.rumbleStart" />
				<span>{{ Math.round(s.rumbleStart * 100) }}% of mode 2</span>
			</div>

			<div class="row">
				<label>Rumble ends</label>
				<input type="range" min="-2" max="1" step="0.05" v-model.number="s.rumbleEnd" />
				<span>{{ s.rumbleEnd >= 0 ? '+' : '' }}{{ s.rumbleEnd.toFixed(2) }}s vs ding</span>
			</div>

			<div class="row">
				<label>Max rumble</label>
				<input type="range" min="0" max="4" step="0.05" v-model.number="s.rumbleIntensity" />
				<span>{{ s.rumbleIntensity.toFixed(2) }}×</span>
			</div>

			<div class="row">
				<label>Snow stir</label>
				<input type="range" min="0" max="0.2" step="0.005" v-model.number="s.snowStir" />
				<span>{{ s.snowStir.toFixed(3) }}</span>
			</div>

			<div class="row">
				<label>Ding (song time)</label>
				<input type="range" min="6" max="11" step="0.05" v-model.number="s.dingTime" />
				<span>{{ s.dingTime.toFixed(2) }}s → {{ budget.toFixed(2) }}s camera</span>
			</div>

			<div class="row buttons">
				<button @click="gameState.debugAddPulls(5)">+5 pulls</button>
				<button @click="gameState.doPull()">Pull</button>
				<button @click="resetPullPanSettings()">Reset</button>
			</div>

			<div v-if="last.plan" class="plan">
				<div><strong>Last pull</strong>: {{ last.plan.note }}</div>
				<div>mode 1 {{ last.plan.mode1Speed.toFixed(2) }} u/s, mode 2 {{ last.plan.mode2Speed.toFixed(2) }} u/s</div>
				<div v-if="last.plan.rumble">rumble {{ last.plan.rumble.from.toFixed(2) }}s → {{ last.plan.rumble.to.toFixed(2) }}s (capsule at {{ last.plan.budget.toFixed(2) }}s, ding at {{ (last.plan.budget + 0.8).toFixed(2) }}s)</div>
				<table><tbody>
					<tr><th>mode</th><th>start</th><th>dur</th><th>len</th><th>to</th></tr>
					<tr v-for="(sg, i) in last.plan.segments" :key="i">
						<td>{{ sg.mode }}</td>
						<td>{{ sg.start.toFixed(2) }}</td>
						<td>{{ sg.duration.toFixed(2) }}</td>
						<td>{{ sg.length.toFixed(1) }}</td>
						<td>{{ sg.to }}</td>
					</tr>
				</tbody></table>
			</div>

			<details v-if="last.table" class="plan">
				<summary>Mode 2 table ({{ last.table.length }} poses, {{ tableRange }})</summary>
				<table><tbody>
					<tr><th>pose</th><th>len</th><th>time @ speed</th></tr>
					<tr v-for="row in last.table" :key="row.id">
						<td>{{ row.id }}</td>
						<td>{{ row.length.toFixed(1) }}</td>
						<td>{{ (row.length / s.cameraSpeed).toFixed(2) }}s</td>
					</tr>
				</tbody></table>
			</details>
		</div>
	</div>
</template>
<script setup>

// vue
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

// app
import { pullPanSettings, pullPanLastPlan, resetPullPanSettings, cameraBudget } from '../classes/PullPanSettings';

const props = defineProps({
	gameState: Object
});

// short names for the template
const s = pullPanSettings;
const last = pullPanLastPlan;

// hidden unless ?pulldebug is in the URL, or toggled with `
const visible = ref(new URLSearchParams(window.location.search).has('pulldebug'));
const collapsed = ref(false);

// only years using the pan animator get the panel
const usesPans = computed(() => props.gameState?.currentLevelData?.value?.pullAnimation === 'pans');

// camera time the current ding setting gives us
const budget = computed(() => cameraBudget(s));

// shortest/longest mode 2 times at the current speed
const tableRange = computed(() => {
	const t = last.table;
	if (!t || !t.length) return '';
	return `${(t[0].length / s.cameraSpeed).toFixed(2)}–${(t[t.length - 1].length / s.cameraSpeed).toFixed(2)}s`;
});

// the ` toggle only works in dev (npm run dev); shared builds need ?pulldebug
function onKey(e) {
	if (import.meta.env.DEV && e.key === '`' && !e.repeat)
		visible.value = !visible.value;
}
onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => window.removeEventListener('keydown', onKey));

</script>
<style lang="scss" scoped>

	.pullDebugPanel {
		position: fixed;
		top: 10px;
		left: 10px;
		z-index: 3000;
		width: 420px;
		max-height: calc(100vh - 20px);
		overflow-y: auto;
		padding: 8px 10px;
		border-radius: 6px;
		background: rgba(0, 0, 0, 0.75);
		color: white;
		font: 12px/1.4 monospace;
		pointer-events: initial;

		.header {
			display: flex;
			gap: 6px;
			align-items: center;
			strong { flex: 1; }
		}

		button {
			font: inherit;
			padding: 1px 8px;
			cursor: pointer;
		}

		.row {
			display: flex;
			align-items: center;
			gap: 6px;
			margin: 4px 0;

			& > label:first-child { width: 120px; flex-shrink: 0; }
			input[type=range] { flex: 1; }
			span { width: 130px; text-align: right; }
			.radio { width: auto; }

			&.dim { opacity: 0.45; }
			&.buttons { justify-content: flex-end; }
		}

		.plan {
			margin-top: 8px;
			border-top: 1px solid rgba(255, 255, 255, 0.25);
			padding-top: 6px;

			table { width: 100%; border-collapse: collapse; }
			th, td { text-align: left; padding: 0 4px; white-space: nowrap; }
		}
	}

</style>
