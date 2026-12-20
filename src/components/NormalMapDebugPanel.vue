<!--
	NormalMapDebugPanel.vue
	-----------------------

	Hidden debug panel for tuning the scratch normal maps on the globe glass and base
	(see NormalMapSettings.js). Show it with ?normaldebug in the URL, or (in dev only) toggle it
	with the backslash (\) key. Changes apply live and are saved to localStorage.
-->
<template>
	<div v-if="visible" class="normalDebugPanel" @pointerdown.stop @wheel.stop>

		<div class="header">
			<strong>Globe normal maps</strong>
			<button @click="collapsed = !collapsed">{{ collapsed ? '+' : '−' }}</button>
			<button @click="visible = false">×</button>
		</div>

		<div v-show="!collapsed" class="body">
			<template v-for="m in materials" :key="m.key">
				<div class="section">{{ m.label }}</div>
				<div v-for="k in knobs" :key="m.key + k.key" class="row">
					<label>{{ k.label }}</label>
					<input type="range" :min="k.min" :max="k.max" :step="k.step" v-model.number="s[m.key][k.key]" />
					<input type="number" :step="k.step" v-model.number="s[m.key][k.key]" />
				</div>
			</template>

			<div class="row buttons">
				<button @click="copyValues">{{ copied ? 'Copied!' : 'Copy values' }}</button>
				<button @click="resetNormalMapSettings()">Reset</button>
			</div>
			<pre class="values">{{ valuesText }}</pre>
		</div>
	</div>
</template>
<script setup>

// vue
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

// app
import { normalMapSettings, resetNormalMapSettings } from '../classes/NormalMapSettings';

// short name for the template
const s = normalMapSettings;

const materials = [
	{ key: 'glass', label: 'Globe glass' },
	{ key: 'base', label: 'Globe base' },
];

const knobs = [
	{ key: 'strength', label: 'Strength', min: 0, max: 10, step: 0.05 },
	{ key: 'repeatX', label: 'Repeat U', min: 0.05, max: 10, step: 0.05 },
	{ key: 'repeatY', label: 'Repeat V', min: 0.05, max: 10, step: 0.05 },
	{ key: 'offsetX', label: 'Offset U', min: 0, max: 1, step: 0.01 },
	{ key: 'offsetY', label: 'Offset V', min: 0, max: 1, step: 0.01 },
	{ key: 'rotation', label: 'Rotation °', min: -180, max: 180, step: 1 },
];

// hidden unless ?normaldebug is in the URL, or toggled with \
const visible = ref(new URLSearchParams(window.location.search).has('normaldebug'));
const collapsed = ref(false);

// the numbers to send back
const valuesText = computed(() => JSON.stringify(s, null, 1));
const copied = ref(false);
async function copyValues() {
	try {
		await navigator.clipboard.writeText(valuesText.value);
		copied.value = true;
		setTimeout(() => copied.value = false, 1500);
	} catch (e) { /* clipboard blocked: the values are shown below the buttons */ }
}

// the \ toggle only works in dev (npm run dev); shared builds need ?normaldebug
function onKey(e) {
	if (import.meta.env.DEV && e.key === '\\' && !e.repeat)
		visible.value = !visible.value;
}
onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => window.removeEventListener('keydown', onKey));

</script>
<style lang="scss" scoped>

	.normalDebugPanel {
		position: fixed;
		top: 10px;
		right: 10px;
		z-index: 3000;
		width: 380px;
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

		.section {
			margin-top: 8px;
			border-top: 1px solid rgba(255, 255, 255, 0.25);
			padding-top: 4px;
			font-weight: bold;
		}

		.row {
			display: flex;
			align-items: center;
			gap: 6px;
			margin: 4px 0;

			& > label:first-child { width: 90px; flex-shrink: 0; }
			input[type=range] { flex: 1; }
			input[type=number] { width: 64px; font: inherit; }

			&.buttons { justify-content: flex-end; margin-top: 8px; }
		}

		.values {
			margin: 6px 0 0;
			white-space: pre-wrap;
			user-select: text;
		}
	}

</style>
