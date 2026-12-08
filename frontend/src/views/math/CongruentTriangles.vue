<template>
  <div class="page">
    <div class="page-header">
      <div>
        <div class="page-badge pill math">数学 · 初中几何</div>
        <h1>全等三角形判定</h1>
        <p class="page-desc">
          调整两组三角形的边和角，尝试满足不同判定条件（SSS、SAS、ASA、AAS），观察什么时候两个三角形能够完全重合（全等）。
        </p>
      </div>
    </div>

    <ParameterAnimation :key="criterion" :parameters="demoParameters" />
    <div class="layout">
      <div class="viz card">
        <div class="viz-head">
          <div class="viz-title">对比实验</div>
          <div class="mode-tabs">
            <button class="tab" :class="{active: criterion==='SSS'}" @click="criterion='SSS'">SSS</button>
            <button class="tab" :class="{active: criterion==='SAS'}" @click="criterion='SAS'">SAS</button>
            <button class="tab" :class="{active: criterion==='ASA'}" @click="criterion='ASA'">ASA</button>
            <button class="tab" :class="{active: criterion==='AAS'}" @click="criterion='AAS'">AAS</button>
          </div>
        </div>
        <div class="svg-wrap">
          <svg :viewBox="`0 0 ${W} ${H}`" class="plot">
            <rect x="0" y="0" :width="W" :height="H" fill="#fbfcfe" rx="10"/>
            <line x1="20" :y1="H/2" :x2="W-20" :y2="H/2" stroke="#eef2f7" stroke-width="1" stroke-dasharray="6 4"/>

            <!-- left triangle -->
            <g :transform="`translate(170, 300)`">
              <polygon :points="polyA" fill="rgba(79,125,243,0.12)" stroke="#4f7df3" stroke-width="2.5" stroke-linejoin="round"/>
              <text :x="A.x-14" :y="A.y+6" font-size="12" fill="#6b7a90">A</text>
              <text :x="B.x+8" :y="B.y+6" font-size="12" fill="#6b7a90">B</text>
              <text :x="C1.x-6" :y="C1.y-10" font-size="12" fill="#6b7a90">C</text>
              <g font-size="12" font-weight="600">
                <text :x="mid(A,B).x" :y="mid(A,B).y+18" fill="#3f6fe0" text-anchor="middle">c={{ fmt(sideC1) }}</text>
                <text :x="mid(A,C1).x-16" :y="mid(A,C1).y-4" fill="#059669">b={{ fmt(sideB1) }}</text>
                <text :x="mid(B,C1).x+8" :y="mid(B,C1).y-4" fill="#d97706">a={{ fmt(sideA1) }}</text>
              </g>
              <text x="-40" y="70" font-size="13" fill="#4f7df3" font-weight="700">△ABC</text>
            </g>

            <!-- right triangle -->
            <g :transform="`translate(560, 300)`">
              <polygon :points="polyB" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2.5" stroke-linejoin="round"/>
              <text :x="A2.x-14" :y="A2.y+6" font-size="12" fill="#6b7a90">D</text>
              <text :x="B2.x+8" :y="B2.y+6" font-size="12" fill="#6b7a90">E</text>
              <text :x="C2.x-6" :y="C2.y-10" font-size="12" fill="#6b7a90">F</text>
              <g font-size="12" font-weight="600">
                <text :x="mid(A2,B2).x" :y="mid(A2,B2).y+18" fill="#3f6fe0" text-anchor="middle">f={{ fmt(sideC2) }}</text>
                <text :x="mid(A2,C2).x-16" :y="mid(A2,C2).y-4" fill="#059669">e={{ fmt(sideB2) }}</text>
                <text :x="mid(B2,C2).x+8" :y="mid(B2,C2).y-4" fill="#d97706">d={{ fmt(sideA2) }}</text>
              </g>
              <text x="-40" y="70" font-size="13" fill="#059669" font-weight="700">△DEF</text>
            </g>

            <!-- verdict -->
            <g :transform="`translate(${W/2-110}, 24)`">
              <rect x="0" y="0" width="220" height="56" rx="12" fill="white" stroke="#e3e8f2"/>
              <text x="110" y="22" font-size="12" fill="#6b7a90" text-anchor="middle">判定结果</text>
              <text x="110" y="44" font-size="16" :fill="isCongruent ? '#059669' : '#d97706'" text-anchor="middle" font-weight="800">{{ isCongruent ? '全等（可重合）' : '不一定全等' }}</text>
            </g>
          </svg>
        </div>
        <div class="formula-bar">
          <span class="formula-label">当前条件：</span>
          <span class="formula-main small">{{ conditionText.description }} <MathFormula :formula="conditionText.formula" /></span>
        </div>
      </div>

      <div class="controls">
        <div class="card control-card">
          <h3 class="section-title"><span class="dot"></span>调节三角形</h3>
          <p class="hint-top">固定 △ABC，调节 △DEF 的参数，尝试满足 {{ criterion }} 条件。</p>

          <template v-if="criterion === 'SSS'">
            <div class="control"><div class="control-head"><label>DE (=AB)</label><span class="control-val">{{ dE }}</span></div><input type="range" min="4" max="12" step="0.5" v-model.number="dE" /></div>
            <div class="control"><div class="control-head"><label>DF (=AC)</label><span class="control-val">{{ dF }}</span></div><input type="range" min="4" max="12" step="0.5" v-model.number="dF" /></div>
            <div class="control"><div class="control-head"><label>EF (=BC)</label><span class="control-val">{{ eF }}</span></div><input type="range" min="4" max="12" step="0.5" v-model.number="eF" /></div>
          </template>

          <template v-else-if="criterion === 'SAS'">
            <div class="control"><div class="control-head"><label>DE (=AB)</label><span class="control-val">{{ dE }}</span></div><input type="range" min="4" max="12" step="0.5" v-model.number="dE" /></div>
            <div class="control"><div class="control-head"><label>∠D (=∠A)</label><span class="control-val">{{ angleD }}°</span></div><input type="range" min="20" max="140" step="1" v-model.number="angleD" /></div>
            <div class="control"><div class="control-head"><label>DF (=AC)</label><span class="control-val">{{ dF }}</span></div><input type="range" min="4" max="12" step="0.5" v-model.number="dF" /></div>
          </template>

          <template v-else-if="criterion === 'ASA'">
            <div class="control"><div class="control-head"><label>∠D (=∠A)</label><span class="control-val">{{ angleD }}°</span></div><input type="range" min="20" max="140" step="1" v-model.number="angleD" /></div>
            <div class="control"><div class="control-head"><label>DE (=AB)</label><span class="control-val">{{ dE }}</span></div><input type="range" min="4" max="12" step="0.5" v-model.number="dE" /></div>
            <div class="control"><div class="control-head"><label>∠E (=∠B)</label><span class="control-val">{{ angleE }}°</span></div><input type="range" min="20" max="140" step="1" v-model.number="angleE" /></div>
          </template>

          <template v-else>
            <div class="control"><div class="control-head"><label>∠D (=∠A)</label><span class="control-val">{{ angleD }}°</span></div><input type="range" min="20" max="140" step="1" v-model.number="angleD" /></div>
            <div class="control"><div class="control-head"><label>∠E (=∠B)</label><span class="control-val">{{ angleE }}°</span></div><input type="range" min="20" max="140" step="1" v-model.number="angleE" /></div>
            <div class="control"><div class="control-head"><label>DF (=AC)</label><span class="control-val">{{ dF }}</span></div><input type="range" min="4" max="12" step="0.5" v-model.number="dF" /></div>
          </template>

          <div class="presets">
            <span class="presets-label">操作：</span>
            <button class="btn sm" @click="matchLeft">设为与△ABC相同</button>
            <button class="btn sm" @click="randomize">随机打乱</button>
          </div>
        </div>

        <div class="card control-card">
          <h3 class="section-title"><span class="dot" style="background:#10b981"></span>对应量对比</h3>
          <div class="props">
            <div class="prop"><span class="prop-k">AB / DE</span><span class="prop-v">{{ fmt(sideC1) }} / {{ fmt(sideC2) }}</span></div>
            <div class="prop"><span class="prop-k">AC / DF</span><span class="prop-v">{{ fmt(sideB1) }} / {{ fmt(sideB2) }}</span></div>
            <div class="prop"><span class="prop-k">BC / EF</span><span class="prop-v">{{ fmt(sideA1) }} / {{ fmt(sideA2) }}</span></div>
            <div class="prop"><span class="prop-k">∠A / ∠D</span><span class="prop-v">{{ fmt(angleA1) }}° / {{ fmt(angleD) }}°</span></div>
            <div class="prop"><span class="prop-k">∠B / ∠E</span><span class="prop-v">{{ fmt(angleB1) }}° / {{ fmt(angleEComputed) }}°</span></div>
          </div>
        </div>

        <div class="card control-card insight">
          <h3 class="section-title"><span class="dot" style="background:#f59e0b"></span>判定口诀</h3>
          <ul class="insight-list">
            <li><b>SSS</b>：三边分别相等，两个三角形全等。</li>
            <li><b>SAS</b>：两边及其<b>夹角</b>分别相等，两个三角形全等。</li>
            <li><b>ASA</b>：两角及其<b>夹边</b>分别相等，两个三角形全等。</li>
            <li><b>AAS</b>：两角及其中一角的<b>对边</b>分别相等，两个三角形全等。</li>
            <li><b>注意</b>：SSA（两边和其中一边的对角）不能保证全等。</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import MathFormula from '../../components/MathFormula.vue'
import ParameterAnimation from '../../components/ParameterAnimation.vue'

const W = 820
const H = 420
const criterion = ref('SSS')

// Base triangle ABC
const baseAB = ref(8)
const baseAC = ref(6)
const baseAngleA = ref(55) // degrees at A

// Right triangle parameters (user-controlled)
const dE = ref(8)
const dF = ref(6)
const eF = ref(7)
const angleD = ref(55)
const angleE = ref(60)
const demoParameters = computed(() => [{
  label: '边 DE',
  state: dE,
  min: criterion.value === 'SSS' ? Math.max(4, Math.floor(Math.abs(dF.value - eF.value) * 2 + 1) / 2) : 4,
  max: criterion.value === 'SSS' ? Math.min(12, Math.ceil((dF.value + eF.value) * 2 - 1) / 2) : 12,
  step: 0.5,
}])

const A = { x: 0, y: 0 }
const B = computed(() => ({ x: baseAB.value * 18, y: 0 }))
const C1 = computed(() => {
  const rad = (baseAngleA.value * Math.PI) / 180
  return { x: baseAC.value * 18 * Math.cos(rad), y: -baseAC.value * 18 * Math.sin(rad) }
})

const sideC1 = computed(() => dist(A, B.value)) // AB
const sideB1 = computed(() => dist(A, C1.value)) // AC
const sideA1 = computed(() => dist(B.value, C1.value)) // BC
const angleA1 = computed(() => baseAngleA.value)
const angleB1 = computed(() => angleAt(B.value, A, C1.value))

const A2 = { x: 0, y: 0 }
const B2 = computed(() => ({ x: dE.value * 18, y: 0 }))
const C2 = computed(() => {
  if (criterion.value === 'SSS') {
    // build from sides DE=dE, DF=dF, EF=eF
    const x = (dE.value*dE.value + dF.value*dF.value - eF.value*eF.value) / (2 * dE.value)
    const y2 = Math.max(0, dF.value*dF.value - x*x)
    return { x: x * 18, y: -Math.sqrt(y2) * 18 }
  }
  if (criterion.value === 'SAS') {
    const rad = (angleD.value * Math.PI) / 180
    return { x: dF.value * 18 * Math.cos(rad), y: -dF.value * 18 * Math.sin(rad) }
  }
  if (criterion.value === 'ASA') {
    // angles at D and E, included side DE
    const aD = angleD.value * Math.PI / 180
    const aE = angleE.value * Math.PI / 180
    const aF = Math.PI - aD - aE
    if (aF <= 0) return { x: dE.value * 9, y: -60 }
    const AD = (dE.value * Math.sin(aE)) / Math.sin(aF) // DF
    return { x: AD * 18 * Math.cos(aD), y: -AD * 18 * Math.sin(aD) }
  }
  // AAS: angles at D and E, side DF (opposite E)
  const aD = angleD.value * Math.PI / 180
  const aE = angleE.value * Math.PI / 180
  const aF = Math.PI - aD - aE
  if (aF <= 0) return { x: dE.value * 9, y: -60 }
  // DF / sin(E) = DE / sin(F)
  const DE = (dF.value * Math.sin(aF)) / Math.sin(aE)
  // but we also need DF fixed; so use DF to place C2
  return { x: dF.value * 18 * Math.cos(aD), y: -dF.value * 18 * Math.sin(aD) }
})

const sideC2 = computed(() => dist(A2, B2.value)) // DE
const sideB2 = computed(() => dist(A2, C2.value)) // DF
const sideA2 = computed(() => dist(B2.value, C2.value)) // EF
const angleEComputed = computed(() => angleAt(B2.value, A2, C2.value))

const polyA = computed(() => `${A.x},${A.y} ${B.value.x},${B.value.y} ${C1.value.x},${C1.value.y}`)
const polyB = computed(() => `${A2.x},${A2.y} ${B2.value.x},${B2.value.y} ${C2.value.x},${C2.value.y}`)

const isCongruent = computed(() => {
  const eps = 0.35
  return Math.abs(sideC1.value - sideC2.value) < eps &&
         Math.abs(sideB1.value - sideB2.value) < eps &&
         Math.abs(sideA1.value - sideA2.value) < eps
})

const conditionText = computed(() => {
  if (criterion.value === 'SSS') return { description: 'SSS：比较三边是否分别相等', formula: 'AB=DE,\\;AC=DF,\\;BC=EF' }
  if (criterion.value === 'SAS') return { description: 'SAS：比较两边及夹角是否分别相等', formula: 'AB=DE,\\;AC=DF,\\;\\angle A=\\angle D' }
  if (criterion.value === 'ASA') return { description: 'ASA：比较两角及夹边是否分别相等', formula: '\\angle A=\\angle D,\\;\\angle B=\\angle E,\\;AB=DE' }
  return { description: 'AAS：比较两角及一角的对边是否分别相等', formula: '\\angle A=\\angle D,\\;\\angle B=\\angle E,\\;AC=DF' }
})

function dist(p, q) { return Math.hypot(p.x - q.x, p.y - q.y) / 18 }
function mid(p, q) { return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 } }
function angleAt(P, Q, R) {
  // angle at P between PQ and PR
  const v1x = Q.x - P.x, v1y = Q.y - P.y
  const v2x = R.x - P.x, v2y = R.y - P.y
  const dot = v1x*v2x + v1y*v2y
  const l1 = Math.hypot(v1x, v1y)
  const l2 = Math.hypot(v2x, v2y)
  if (l1*l2 === 0) return 0
  return Math.acos(Math.max(-1, Math.min(1, dot/(l1*l2)))) * 180 / Math.PI
}
function fmt(n) { return (Math.round(n * 10) / 10).toFixed(1).replace(/\.0$/, '') }

function matchLeft() {
  dE.value = baseAB.value
  dF.value = baseAC.value
  angleD.value = baseAngleA.value
  angleE.value = Math.round(angleB1.value)
  // compute EF for SSS
  eF.value = Math.round(sideA1.value * 10) / 10
}
function randomize() {
  dE.value = +(4 + Math.random() * 8).toFixed(1)
  dF.value = +(4 + Math.random() * 8).toFixed(1)
  eF.value = +(4 + Math.random() * 8).toFixed(1)
  angleD.value = Math.round(30 + Math.random() * 100)
  angleE.value = Math.round(30 + Math.random() * 100)
}
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 20px; }
.page-badge { margin-bottom: 10px; }
.page-header h1 { margin: 0 0 8px 0; font-size: 28px; font-weight: 800; color: #1a2540; }
.page-desc { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.75; max-width: 900px; }
.layout { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(340px, 1fr); gap: 20px; align-items: start; }
.viz { padding: 20px; }
.viz-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; gap: 12px; flex-wrap: wrap; }
.viz-title { font-size: 15px; font-weight: 700; color: var(--text); }
.mode-tabs { display: flex; gap: 6px; flex-wrap: wrap; }
.tab { padding: 6px 14px; border-radius: 8px; border: 1px solid var(--border); background: #fff; color: var(--muted); font-size: 13px; font-family: inherit; }
.tab.active { background: var(--primary-light); color: var(--primary); border-color: #c9d8fb; font-weight: 600; }
.svg-wrap { width: 100%; border: 1px solid #e8ecf2; border-radius: 10px; overflow: hidden; background: #fbfcfe; }
.plot { width: 100%; height: auto; display: block; }
.formula-bar { margin-top: 14px; padding: 12px 16px; background: #f6f8fc; border-radius: 10px; border: 1px solid #edf0f5; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.formula-label { font-size: 13px; color: var(--muted); font-weight: 600; white-space: nowrap; }
.formula-main.small { font-size: 14px; font-weight: 600; color: #3a5fa8; line-height: 1.6; }
.controls { display: flex; flex-direction: column; gap: 16px; }
.control-card { padding: 20px; }
.hint-top { margin: 0 0 14px; font-size: 12px; color: #8593a6; line-height: 1.6; }
.control { margin-bottom: 16px; }
.control:last-of-type { margin-bottom: 10px; }
.control-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
.control-head label { font-size: 13px; font-weight: 700; color: var(--text); }
.control-val { font-size: 13px; font-weight: 700; color: var(--primary); font-family: var(--mono); background: #f3f6fb; padding: 2px 8px; border-radius: 6px; min-width: 44px; text-align: right; }
.presets { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding-top: 14px; border-top: 1px dashed var(--border); }
.presets-label { font-size: 12px; color: var(--muted); font-weight: 600; }
.props { display: flex; flex-direction: column; }
.prop { display: flex; justify-content: space-between; gap: 16px; padding: 10px 0; border-bottom: 1px solid #f0f3f7; font-size: 13px; }
.prop:last-child { border-bottom: none; padding-bottom: 0; }
.prop:first-of-type { padding-top: 0; }
.prop-k { color: var(--muted); white-space: nowrap; }
.prop-v { color: var(--text); font-weight: 600; text-align: right; font-family: var(--mono); font-size: 12px; }
.insight { background: #fffcf5; border-color: #f5ead6; }
.insight-list { margin: 0; padding-left: 18px; color: #5f5a4a; font-size: 13px; line-height: 1.85; }
.insight-list li { margin-bottom: 6px; }
.insight-list li:last-child { margin-bottom: 0; }
.insight-list b { color: #3d3a30; }
@media (max-width: 1100px) { .layout { grid-template-columns: 1fr; } }
</style>
