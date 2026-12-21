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

			<div class="section">Snow lift</div>
			<div class="row">
				<label>Snow lift</label>
				<input type="range" min="0" max="1.5" step="0.01" v-model.number="s.snowLift" />
				<input type="number" step="0.01" v-model.number="s.snowLift" />
			</div>
			<div class="row" :class="{ dim: s.snowLift === 0 }">
				<label>Brightness from</label>
				<input type="range" min="0" max="1" step="0.01" v-model.number="s.snowThreshold" />
				<input type="number" step="0.01" v-model.number="s.snowThreshold" />
			</div>
			<div class="row" :class="{ dim: s.snowLift === 0 }">
				<label>Max colour</label>
				<input type="range" min="0.01" max="1" step="0.01" v-model.number="s.snowMaxSaturation" />
				<input type="number" step="0.01" v-model.number="s.snowMaxSaturation" />
			</div>

			<div class="section">Ambient occlusion (experimental)</div>
			<div class="row">
				<label>AO strength</label>
				<input type="range" min="0" max="1" step="0.01" v-model.number="s.aoStrength" />
				<input type="number" step="0.01" v-model.number="s.aoStrength" />
			</div>
			<div class="row" :class="{ dim: s.aoStrength === 0 }">
				<label>AO radius</label>
				<input type="range" min="0.01" max="1" step="0.01" v-model.number="s.aoRadius" />
				<input type="number" step="0.01" v-model.number="s.aoRadius" />
			</div>
			<div class="row" :class="{ dim: s.aoStrength === 0 }">
				<label>AO max distance</label>
				<input type="range" min="0.01" max="1" step="0.01" v-model.number="s.aoMaxDistance" />
				<input type="number" step="0.01" v-model.number="s.aoMaxDistance" />
			</div>

			<div class="section">Materials <span class="hint">(this year's; names shared across years)</span></div>
			<div class="row">
				<input class="filter" type="text" placeholder="filter..." v-model="matFilter" />
			</div>
			<div class="matList">
				<div class="matRow head">
					<span>material</span>
					<span title="gets snow lift">snow</span>
					<span title="AO leaves it alone">no AO</span>
				</div>
				<div v-for="name in shownMaterials" :key="name" class="matRow">
					<span class="matName" :title="name">{{ name }}</span>
					<input type="checkbox" :checked="s.snowLiftMaterials.includes(name)" @change="toggle('snowLiftMaterials', name)" />
					<input type="checkbox" :checked="s.aoSkipMaterials.includes(name)" @change="toggle('aoSkipMaterials', name)" />
				</div>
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
import { lightingSettings, resetLightingSettings, sceneMaterials, HDRI_OPTIONS, TONE_MAPPING_OPTIONS } from '../classes/LightingSettings';

// short name for the template
const s = lightingSettings;

// hidden unless ?lightdebug is in the URL, or toggled with ]
const visible = ref(new URLSearchParams(window.location.search).has('lightdebug'));
const collapsed = ref(false);

// material list (alphabetical), filtered by the search box
const matFilter = ref('');
const shownMaterials = computed(() => {
	const f = matFilter.value.trim().toLowerCase();
	return sceneMaterials.names.filter(n => !f || n.toLowerCase().includes(f));
});
function toggle(key, name) {
	const list = s[key];
	const i = list.indexOf(name);
	if (i >= 0) list.splice(i, 1);
	else list.push(name);
	list.sort((a, b) => a.localeCompare(b));
}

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

			& > label:first-child { width: 110px; flex-shrink: 0; }
			input[type=range], select { flex: 1; }
			input[type=number] { width: 64px; font: inherit; }

			&.dim { opacity: 0.45; }
			&.buttons { justify-content: flex-end; margin-top: 8px; }
		}

		.hint { font-weight: normal; opacity: 0.6; }
		.filter { flex: 1; font: inherit; }

		.matList {
			max-height: 220px;
			overflow-y: auto;
			border: 1px solid rgba(255, 255, 255, 0.2);
			padding: 2px 4px;
		}
		.matRow {
			display: grid;
			grid-template-columns: 1fr 44px 44px;
			align-items: center;
			&:hover { background: rgba(255, 255, 255, 0.08); }
			&.head { opacity: 0.6; position: sticky; top: 0; background: #222; }
			input { justify-self: center; margin: 1px; }
			.matName { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
		}

		.values {
			margin: 6px 0 0;
			white-space: pre-wrap;
			user-select: text;
		}
	}

</style>
