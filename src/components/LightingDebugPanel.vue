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

			<!-- opt-in extras: each group is off until its first knob is turned up -->
			<template v-for="g in EXTRA_GROUPS" :key="g.title">
				<div class="section">{{ g.title }} <span class="hint">{{ g.hint }}</span></div>
				<template v-for="k in g.knobs" :key="k.key">
					<div class="row" :class="{ dim: k.dimUnless && !k.dimUnless(s) }">
						<label>{{ k.label }}</label>
						<template v-if="k.type === 'select'">
							<select v-model.number="s[k.key]">
								<option v-for="o in k.options" :key="o.v" :value="o.v">{{ o.t }}</option>
							</select>
						</template>
						<template v-else-if="k.type === 'check'">
							<input type="checkbox" v-model="s[k.key]" />
						</template>
						<template v-else-if="k.type === 'color'">
							<input type="color" v-model="s[k.key]" />
						</template>
						<template v-else>
							<input type="range" :min="k.min" :max="k.max" :step="k.step" v-model.number="s[k.key]" />
							<input type="number" :step="k.step" v-model.number="s[k.key]" />
						</template>
					</div>
				</template>
			</template>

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
				<button @click="pasteValues">Paste values</button>
				<button @click="resetLightingSettings()">Reset</button>
			</div>
			<div v-if="pasteBoxOpen" class="pasteBox">
				<textarea ref="pasteArea" v-model="pasteText" placeholder="paste the JSON here (Ctrl+V)" rows="6"></textarea>
				<div class="row buttons">
					<button @click="applyPasted(pasteText)">Apply</button>
					<button @click="pasteBoxOpen = false">Cancel</button>
				</div>
			</div>
			<div v-if="pasteMsg" class="pasteMsg" :class="{ bad: pasteBad }">{{ pasteMsg }}</div>
			<pre class="values">{{ valuesText }}</pre>
		</div>
	</div>
</template>
<script setup>

// vue
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue';

// app
import { lightingSettings, resetLightingSettings, applyLightingJSON, sceneMaterials, HDRI_OPTIONS, TONE_MAPPING_OPTIONS } from '../classes/LightingSettings';

// short name for the template
const s = lightingSettings;

// hidden unless ?lightdebug is in the URL, or toggled with ]
const visible = ref(new URLSearchParams(window.location.search).has('lightdebug'));
const collapsed = ref(false);

// the opt-in extras, drawn by the v-for above (keys are in LightingSettings.js)
const sunOn = st => st.sunStrength > 0;
const anime = st => st.animeToon;
const EXTRA_GROUPS = [
	{ title: 'Quality', hint: '', knobs: [
		{ key: 'sharpen', label: 'Sharpen', min: 0, max: 1.5, step: 0.01 },
		{ key: 'msaa', label: 'Anti-aliasing', type: 'select', options: [{ v: 0, t: 'Off' }, { v: 2, t: 'MSAA 2x' }, { v: 4, t: 'MSAA 4x' }, { v: 8, t: 'MSAA 8x' }] },
	]},
	{ title: 'Colour grade', hint: '(1 / 1 / 0 / 0 = off)', knobs: [
		{ key: 'gradeContrast', label: 'Contrast', min: 0.5, max: 1.8, step: 0.01 },
		{ key: 'gradeSaturation', label: 'Saturation', min: 0, max: 2, step: 0.01 },
		{ key: 'gradeWarmth', label: 'Warmth', min: -1, max: 1, step: 0.01 },
		{ key: 'gradeBrightness', label: 'Brightness', min: -0.3, max: 0.3, step: 0.005 },
	]},
	{ title: 'Sun & shadows', hint: '(strength 0 = off)', knobs: [
		{ key: 'sunStrength', label: 'Sun strength', min: 0, max: 6, step: 0.05 },
		{ key: 'sunAzimuth', label: 'Sun direction', min: 0, max: 360, step: 1, dimUnless: st => sunOn(st) || st.animeToon },
		{ key: 'sunElevation', label: 'Sun height', min: 5, max: 90, step: 1, dimUnless: st => sunOn(st) || st.animeToon },
		{ key: 'sunColor', label: 'Sun colour', type: 'color', dimUnless: sunOn },
		{ key: 'shadowSoftness', label: 'Shadow softness', min: 0, max: 10, step: 0.1, dimUnless: sunOn },
	]},
	{ title: 'Glass', hint: '', knobs: [
		{ key: 'glassReflections', label: 'Glass reflections', min: 0, max: 4, step: 0.05 },
		{ key: 'glassRefraction', label: 'Refraction', type: 'check' },
		{ key: 'glassThickness', label: 'Thickness', min: 0, max: 0.5, step: 0.005, dimUnless: st => st.glassRefraction },
		{ key: 'glassIOR', label: 'IOR', min: 1, max: 2.3, step: 0.01, dimUnless: st => st.glassRefraction },
	]},
	{ title: 'Bloom', hint: '(strength 0 = off)', knobs: [
		{ key: 'bloomStrength', label: 'Bloom strength', min: 0, max: 3, step: 0.01 },
		{ key: 'bloomRadius', label: 'Bloom radius', min: 0, max: 1, step: 0.01, dimUnless: st => st.bloomStrength > 0 },
		{ key: 'bloomThreshold', label: 'Bloom from', min: 0, max: 3, step: 0.01, dimUnless: st => st.bloomStrength > 0 },
	]},
	{ title: 'Depth of field', hint: '(aperture 0 = off)', knobs: [
		{ key: 'dofAperture', label: 'Aperture', min: 0, max: 0.5, step: 0.005 },
		{ key: 'dofMaxBlur', label: 'Max blur', min: 0, max: 0.05, step: 0.001, dimUnless: st => st.dofAperture > 0 },
		{ key: 'dofFocusOffset', label: 'Focus offset', min: -2, max: 2, step: 0.01, dimUnless: st => st.dofAperture > 0 },
	]},
	{ title: 'Cel shading', hint: '(0 = off)', knobs: [
		{ key: 'celBands', label: 'Light bands', min: 0, max: 8, step: 1 },
		{ key: 'inkStrength', label: 'Ink outlines', min: 0, max: 1, step: 0.01 },
		{ key: 'inkThreshold', label: 'Ink threshold', min: 0.02, max: 0.6, step: 0.01, dimUnless: st => st.inkStrength > 0 },
	]},
	{ title: 'Anime shading', hint: '(Genshin-ish; light dir = sun dir/height)', knobs: [
		{ key: 'animeToon', label: 'Anime shading', type: 'check' },
		{ key: 'animeShadowColor', label: 'Shadow tint', type: 'color', dimUnless: anime },
		{ key: 'animeShadowStrength', label: 'Shadow strength', min: 0, max: 1, step: 0.01, dimUnless: anime },
		{ key: 'animeThreshold', label: 'Shadow line', min: 0, max: 1, step: 0.01, dimUnless: anime },
		{ key: 'animeSoftness', label: 'Line softness', min: 0, max: 0.3, step: 0.005, dimUnless: anime },
		{ key: 'animeBrightness', label: 'Brightness', min: 0.3, max: 2, step: 0.01, dimUnless: anime },
		{ key: 'animeRim', label: 'Rim light', min: 0, max: 1.5, step: 0.01, dimUnless: anime },
		{ key: 'animeRimWidth', label: 'Rim width', min: 0.05, max: 0.8, step: 0.01, dimUnless: anime },
		{ key: 'animeSpec', label: 'Highlight', min: 0, max: 1, step: 0.01, dimUnless: anime },
		{ key: 'animeSpecSize', label: 'Highlight size', min: 0.005, max: 0.3, step: 0.005, dimUnless: anime },
		{ key: 'animeOcclusion', label: 'Keep dark areas', min: 0, max: 1, step: 0.01, dimUnless: anime },
		{ key: 'animeOutline', label: 'Outline width', min: 0, max: 4, step: 0.05, dimUnless: anime },
		{ key: 'animeOutlineDarken', label: 'Outline colour', min: 0, max: 1, step: 0.01, dimUnless: anime },
	]},
];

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

// paste a JSON (e.g. one someone sent you) to try it: reads the clipboard, or if the browser won't
// allow that, opens a box to paste into
const pasteBoxOpen = ref(false);
const pasteText = ref('');
const pasteArea = ref(null);
const pasteMsg = ref('');
const pasteBad = ref(false);
function applyPasted(text) {
	try {
		const n = applyLightingJSON(text);
		pasteMsg.value = `Applied ${n} setting${n === 1 ? '' : 's'}.`;
		pasteBad.value = n === 0;
		pasteBoxOpen.value = false;
		pasteText.value = '';
	} catch (e) {
		pasteMsg.value = `Couldn't read that JSON: ${e.message}`;
		pasteBad.value = true;
	}
	setTimeout(() => pasteMsg.value = '', 4000);
}
async function pasteValues() {
	try {
		applyPasted(await navigator.clipboard.readText());
	} catch (e) {
		pasteBoxOpen.value = true;
		nextTick(() => pasteArea.value?.focus());
	}
}

// the ] toggle only works in dev (npm run dev); shared builds need ?lightdebug
function onKey(e) {
	if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) return;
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

		.pasteBox textarea { width: 100%; box-sizing: border-box; font: inherit; }
		.pasteMsg { margin-top: 4px; color: #7f7; &.bad { color: #f88; } }

		.values {
			margin: 6px 0 0;
			white-space: pre-wrap;
			user-select: text;
		}
	}

</style>
