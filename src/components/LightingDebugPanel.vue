<!--
	LightingDebugPanel.vue
	----------------------

	Hidden debug panel for the scene's lighting & look (see LightingSettings.js): HDRI,
	reflection strength, tone mapping, ambient light, globe base smoothness, unlit avatars.
	Show it with ?lightdebug in the URL, or (in dev only) toggle it with the ] key.
	Changes apply live and are saved to localStorage.
-->
<template>
	<div v-if="visible" class="lightDebugPanel" @pointerdown.stop @wheel.stop>

		<div class="header">
			<strong>Lighting</strong>
			<button @click="collapsed = !collapsed">{{ collapsed ? '+' : '−' }}</button>
			<button @click="visible = false">×</button>
		</div>

		<div v-show="!collapsed" class="body">

			<div class="row">
				<label>HDRI</label>
				<select v-model="s.hdri">
					<option v-for="h in HDRI_OPTIONS" :key="h.file" :value="h.file">{{ h.label }}</option>
				</select>
			</div>

			<div class="row">
				<label>Reflections</label>
				<input type="range" min="0" max="5" step="0.05" v-model.number="s.envIntensity" />
				<input type="number" step="0.05" v-model.number="s.envIntensity" />
			</div>

			<div class="row">
				<label>Ambient light</label>
				<input type="range" min="0" max="5" step="0.05" v-model.number="s.ambient" />
				<input type="number" step="0.05" v-model.number="s.ambient" />
			</div>

			<div class="row">
				<label>Tone mapping</label>
				<select v-model.number="s.toneMapping">
					<option v-for="t in TONE_MAPPING_OPTIONS" :key="t.id" :value="t.id">{{ t.label }}</option>
				</select>
			</div>

			<div class="row" :class="{ dim: s.toneMapping === 0 }">
				<label>Exposure</label>
				<input type="range" min="0.1" max="4" step="0.05" v-model.number="s.exposure" />
				<input type="number" step="0.05" v-model.number="s.exposure" />
			</div>

			<div class="row">
				<label>Base smoothness</label>
				<input type="range" min="0" max="1" step="0.01" v-model.number="s.baseSmoothness" />
				<input type="number" step="0.01" v-model.number="s.baseSmoothness" />
			</div>

			<div class="row">
				<label>Vignette</label>
				<input type="range" min="0" max="1" step="0.01" v-model.number="s.vignetteStrength" />
				<input type="number" step="0.01" v-model.number="s.vignetteStrength" />
			</div>

			<div class="row" :class="{ dim: s.vignetteStrength === 0 }">
				<label>Vignette size</label>
				<input type="range" min="0" max="1" step="0.01" v-model.number="s.vignetteSize" />
				<input type="number" step="0.01" v-model.number="s.vignetteSize" />
			</div>

			<div class="row" :class="{ dim: s.vignetteStrength === 0 }">
				<label>Vignette softness</label>
				<input type="range" min="0.01" max="1" step="0.01" v-model.number="s.vignetteSoftness" />
				<input type="number" step="0.01" v-model.number="s.vignetteSoftness" />
			</div>

			<div class="row" :class="{ dim: s.vignetteStrength === 0 }">
				<label>Vignette colour</label>
				<input type="color" v-model="s.vignetteColor" />
			</div>

			<div class="row">
				<label>Avatars unlit</label>
				<input type="checkbox" v-model="s.avatarsUnlit" />
			</div>

			<div class="row buttons">
				<button @click="copyValues">{{ copied ? 'Copied!' : 'Copy values' }}</button>
				<button @click="resetLightingSettings()">Reset</button>
			</div>
			<pre class="values">{{ valuesText }}</pre>
		</div>
	</div>
</template>
<script setup>

// vue
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

// app
import { lightingSettings, resetLightingSettings, HDRI_OPTIONS, TONE_MAPPING_OPTIONS } from '../classes/LightingSettings';

// short name for the template
const s = lightingSettings;

// hidden unless ?lightdebug is in the URL, or toggled with ]
const visible = ref(new URLSearchParams(window.location.search).has('lightdebug'));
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

// the ] toggle only works in dev (npm run dev); shared builds need ?lightdebug
function onKey(e) {
	if (import.meta.env.DEV && e.key === ']' && !e.repeat)
		visible.value = !visible.value;
}
onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => window.removeEventListener('keydown', onKey));

</script>
<style lang="scss" scoped>

	.lightDebugPanel {
		position: fixed;
		bottom: 10px;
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

		button, select {
			font: inherit;
			padding: 1px 8px;
			cursor: pointer;
		}

		.row {
			display: flex;
			align-items: center;
			gap: 6px;
			margin: 4px 0;

			& > label:first-child { width: 110px; flex-shrink: 0; }
			input[type=range], select { flex: 1; }
			input[type=number] { width: 64px; font: inherit; }

			&.dim { opacity: 0.45; }
			&.buttons { justify-content: flex-end; margin-top: 8px; }
		}

		.values {
			margin: 6px 0 0;
			white-space: pre-wrap;
			user-select: text;
		}
	}

</style>
