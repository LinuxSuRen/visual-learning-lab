<template>
  <div class="page">
    <div class="page-header">
      <div>
        <div class="page-badge pill physics">物理 · 初中力学</div>
        <h1>杠杆平衡</h1>
        <p class="page-desc">
          调节左右两侧的力和力臂，观察杠杆何时平衡。理解杠杆平衡条件：<MathFormula formula="F_1L_1=F_2L_2" />（动力×动力臂 = 阻力×阻力臂）。
        </p>
      </div>
    </div>

    <ParameterAnimation :parameters="demoParameters" />
    <div class="layout">
      <div class="viz card">
        <div class="viz-head">
          <div class="viz-title">杠杆示意图</div>
          <div class="status-pill" :class="balanced ? 'ok' : 'no'">
            {{ balanced ? '已平衡' : (netMoment > 0 ? '左侧下沉' : '右侧下沉') }}
          </div>
        </div>
        <div class="svg-wrap">
          <svg :viewBox="`0 0 ${W} ${H}`" class="plot">
            <defs>
              <linearGradient id="beamG" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style="stop-color:#d7c09a"/>
                <stop offset="100%" style="stop-color:#b8925f"/>
              </linearGradient>
              <filter id="shadow" x="-5%" y="-10%" width="110%" height="140%">
                <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity="0.12"/>
              </filter>
            </defs>
            <rect x="0" y="0" :width="W" :height="H" fill="#fbfcfe" rx="10"/>

            <!-- ground/base -->
            <polygon :points="`${pivotX},${pivotY} ${pivotX-28},${baseY} ${pivotX+28},${baseY}`" fill="#8a97aa"/>
            <rect :x="pivotX-60" :y="baseY" width="120" height="12" rx="4" fill="#a7b3c4"/>
            <rect x="40" :y="baseY+12" :width="W-80" height="8" rx="2" fill="#e9edf3"/>

            <!-- beam -->
            <g :transform="`rotate(${tiltDeg}, ${pivotX}, ${pivotY})`">
              <rect :x="pivotX-beamHalf" :y="pivotY-beamThick/2" :width="beamHalf*2" :height="beamThick" rx="6" fill="url(#beamG)" stroke="#a07a4a" stroke-width="1.5" filter="url(#shadow)"/>
              <!-- ticks on beam -->
              <g v-for="i in tickMarks" :key="'t'+i">
                <line :x1="pivotX + i*tickPx" :y1="pivotY-beamThick/2" :x2="pivotX + i*tickPx" :y2="pivotY-beamThick/2+8" stroke="#8a653d" stroke-width="1"/>
                <text :x="pivotX + i*tickPx" :y="pivotY+24" font-size="10" fill="#7a6a58" text-anchor="middle">{{ Math.abs(i) }}</text>
              </g>
              <text :x="pivotX" :y="pivotY+24" font-size="10" fill="#7a6a58" text-anchor="middle">O</text>

              <!-- left force -->
              <g>
                <line :x1="leftX" :y1="pivotY-beamThick/2" :x2="leftX" :y2="pivotY-beamThick/2- forceArrowLen(f1)" stroke="#4f7df3" stroke-width="3" />
                <polygon :points="arrowDownAt(leftX, pivotY-beamThick/2, '#4f7df3')" fill="#4f7df3"/>
                <text :x="leftX" :y="pivotY-beamThick/2 - forceArrowLen(f1) - 10" font-size="13" fill="#3f6fe0" text-anchor="middle" font-weight="700">F₁={{ f1 }}N</text>
                <!-- weight block -->
                <rect :x="leftX-26" :y="pivotY-beamThick/2 - forceArrowLen(f1) - 46" width="52" height="34" rx="6" fill="#e8f0ff" stroke="#8fb0f5" stroke-width="1.5"/>
                <text :x="leftX" :y="pivotY-beamThick/2 - forceArrowLen(f1) - 24" font-size="11" fill="#4f7df3" text-anchor="middle" font-weight="600">{{ f1 }}N</text>
                <!-- hook line -->
                <line :x1="leftX" :y1="pivotY-beamThick/2 - forceArrowLen(f1) - 12" :x2="leftX" :y2="pivotY-beamThick/2 - forceArrowLen(f1)" stroke="#8fb0f5" stroke-width="1.5"/>
              </g>

              <!-- right force -->
              <g>
                <line :x1="rightX" :y1="pivotY-beamThick/2" :x2="rightX" :y2="pivotY-beamThick/2- forceArrowLen(f2)" stroke="#10b981" stroke-width="3" />
                <polygon :points="arrowDownAt(rightX, pivotY-beamThick/2, '#10b981')" fill="#10b981"/>
                <text :x="rightX" :y="pivotY-beamThick/2 - forceArrowLen(f2) - 10" font-size="13" fill="#059669" text-anchor="middle" font-weight="700">F₂={{ f2 }}N</text>
                <rect :x="rightX-26" :y="pivotY-beamThick/2 - forceArrowLen(f2) - 46" width="52" height="34" rx="6" fill="#e9fbf4" stroke="#7fd4b5" stroke-width="1.5"/>
                <text :x="rightX" :y="pivotY-beamThick/2 - forceArrowLen(f2) - 24" font-size="11" fill="#059669" text-anchor="middle" font-weight="600">{{ f2 }}N</text>
                <line :x1="rightX" :y1="pivotY-beamThick/2 - forceArrowLen(f2) - 12" :x2="rightX" :y2="pivotY-beamThick/2 - forceArrowLen(f2)" stroke="#7fd4b5" stroke-width="1.5"/>
              </g>
            </g>

            <!-- pivot point -->
            <circle :cx="pivotX" :cy="pivotY" r="6" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
            <text :x="pivotX + 10" :y="pivotY - 10" font-size="12" fill="#b45309" font-weight="600">支点 O</text>

            <!-- distance labels (not rotated for readability) -->
            <g>
              <line :x1="leftXFlat" :y1="dimY" :x2="pivotX" :y2="dimY" stroke="#8aa0c2" stroke-width="1"/>
              <line :x1="leftXFlat" :y1="dimY-5" :x2="leftXFlat" :y2="dimY+5" stroke="#8aa0c2" stroke-width="1"/>
              <line :x1="pivotX" :y1="dimY-5" :x2="pivotX" :y2="dimY+5" stroke="#8aa0c2" stroke-width="1"/>
              <text :x="(leftXFlat+pivotX)/2" :y="dimY-8" font-size="12" fill="#5f7fb5" text-anchor="middle">L₁ = {{ l1 }}</text>
            </g>
            <g>
              <line :x1="pivotX" :y1="dimY" :x2="rightXFlat" :y2="dimY" stroke="#7ab89a" stroke-width="1"/>
              <line :x1="rightXFlat" :y1="dimY-5" :x2="rightXFlat" :y2="dimY+5" stroke="#7ab89a" stroke-width="1"/>
              <line :x1="pivotX" :y1="dimY-5" :x2="pivotX" :y2="dimY+5" stroke="#7ab89a" stroke-width="1"/>
              <text :x="(rightXFlat+pivotX)/2" :y="dimY-8" font-size="12" fill="#4f9a7a" text-anchor="middle">L₂ = {{ l2 }}</text>
            </g>

            <!-- balance indicator -->
            <g :transform="`translate(${W-170}, 30)`">
              <rect x="0" y="0" width="140" height="64" rx="10" fill="white" stroke="#e3e8f2"/>
              <text x="12" y="20" font-size="11" fill="#6b7a90">力矩对比</text>
              <text x="12" y="38" font-size="12" :fill="balanced ? '#059669' : '#5a6a80'" font-weight="600">左：{{ leftMoment.toFixed(1) }}</text>
              <text x="12" y="54" font-size="12" :fill="balanced ? '#059669' : '#5a6a80'" font-weight="600">右：{{ rightMoment.toFixed(1) }}</text>
              <circle :cx="110" :cy="38" r="14" :fill="balanced ? '#e9fbf4' : '#fff4f2'" :stroke="balanced ? '#34d399' : '#f2b8b0'" stroke-width="1.5"/>
              <text x="110" y="42" font-size="12" :fill="balanced ? '#059669' : '#dc6a5a'" text-anchor="middle" font-weight="700">{{ balanced ? '=' : (netMoment > 0 ? '>' : '<') }}</text>
            </g>
          </svg>
        </div>
        <div class="formula-bar">
          <span class="formula-label">平衡条件：</span>
          <MathFormula class="formula-main small" :formula="balanceFormula" />
        </div>
      </div>

      <div class="controls">
        <div class="card control-card">
          <h3 class="section-title"><span class="dot"></span>调节参数</h3>

          <div class="control-group">
            <div class="group-label left">左侧（动力）</div>
            <div class="control">
              <div class="control-head"><label>F₁ 力的大小</label><span class="control-val blue">{{ f1 }} N</span></div>
              <input type="range" min="1" max="20" step="1" v-model.number="f1" />
            </div>
            <div class="control">
              <div class="control-head"><label>L₁ 力臂（到支点格数）</label><span class="control-val blue">{{ l1 }}</span></div>
              <input type="range" min="1" max="5" step="1" v-model.number="l1" />
            </div>
          </div>

          <div class="control-group">
            <div class="group-label right">右侧（阻力）</div>
            <div class="control">
              <div class="control-head"><label>F₂ 力的大小</label><span class="control-val green">{{ f2 }} N</span></div>
              <input type="range" min="1" max="20" step="1" v-model.number="f2" />
            </div>
            <div class="control">
              <div class="control-head"><label>L₂ 力臂（到支点格数）</label><span class="control-val green">{{ l2 }}</span></div>
              <input type="range" min="1" max="5" step="1" v-model.number="l2" />
            </div>
          </div>

          <div class="presets">
            <span class="presets-label">试一试：</span>
            <button class="btn sm" @click="apply(10,2,10,2)">平衡</button>
            <button class="btn sm" @click="apply(10,3,15,2)">省力杠杆</button>
            <button class="btn sm" @click="apply(15,2,10,3)">费力杠杆</button>
            <button class="btn sm" @click="apply(6,4,8,3)">等力矩</button>
          </div>
        </div>

        <div class="card control-card">
          <h3 class="section-title"><span class="dot" style="background:#10b981"></span>计算结果</h3>
          <div class="props">
            <div class="prop"><span class="prop-k">左侧力矩 F₁×L₁</span><span class="prop-v">{{ leftMoment.toFixed(1) }} N·格</span></div>
            <div class="prop"><span class="prop-k">右侧力矩 F₂×L₂</span><span class="prop-v">{{ rightMoment.toFixed(1) }} N·格</span></div>
            <div class="prop"><span class="prop-k">状态</span><span class="prop-v" :style="{color: balanced ? '#059669' : '#d97706'}">{{ balanced ? '平衡' : '不平衡' }}</span></div>
            <div class="prop"><span class="prop-k">杠杆类型</span><span class="prop-v">{{ leverType }}</span></div>
            <div class="prop"><span class="prop-k">结论</span><span class="prop-v">{{ balanceTip }}</span></div>
          </div>
        </div>

        <div class="card control-card insight">
          <h3 class="section-title"><span class="dot" style="background:#f59e0b"></span>观察要点</h3>
          <ul class="insight-list">
            <li>杠杆平衡条件：<MathFormula formula="F_1L_1=F_2L_2" />。</li>
            <li>当动力臂大于阻力臂（L₁ &gt; L₂）时，为<b>省力杠杆</b>（但费距离）。</li>
            <li>当动力臂小于阻力臂（L₁ &lt; L₂）时，为<b>费力杠杆</b>（但省距离）。</li>
            <li>动力臂等于阻力臂时，为<b>等臂杠杆</b>（如天平）。</li>
            <li>平衡时两侧力矩相等，与杠杆是否水平无关（理想模型）。</li>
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

const W = 900
const H = 460
const pivotX = 450
const pivotY = 240
const baseY = 340
const beamHalf = 340
const beamThick = 22
const tickPx = 56
const dimY = 405

const f1 = ref(10)
const l1 = ref(3)
const f2 = ref(15)
const l2 = ref(2)
const demoParameters = [
  { label: '左侧力 F₁', state: f1, min: 1, max: 20, step: 1 },
  { label: '左侧力臂 L₁', state: l1, min: 1, max: 5, step: 1 },
  { label: '右侧力 F₂', state: f2, min: 1, max: 20, step: 1 },
  { label: '右侧力臂 L₂', state: l2, min: 1, max: 5, step: 1 },
]

const leftMoment = computed(() => f1.value * l1.value)
const rightMoment = computed(() => f2.value * l2.value)
const netMoment = computed(() => leftMoment.value - rightMoment.value)
const balanced = computed(() => Math.abs(netMoment.value) < 0.01)
const balanceFormula = computed(() => `F_1L_1=${f1.value}\\times${l1.value}=${leftMoment.value.toFixed(1)}\\quad ${balanced.value ? '=' : (netMoment.value > 0 ? '>' : '<')}\\quad F_2L_2=${f2.value}\\times${l2.value}=${rightMoment.value.toFixed(1)}`)

const tiltDeg = computed(() => {
  if (balanced.value) return 0
  const diff = netMoment.value
  const maxTilt = 10
  const t = Math.max(-maxTilt, Math.min(maxTilt, diff * 0.6))
  return -t // positive netMoment means left heavier -> rotate counterclockwise (negative in svg y-down? we'll use negative to lift right)
})

const leftX = computed(() => pivotX - l1.value * tickPx)
const rightX = computed(() => pivotX + l2.value * tickPx)
const leftXFlat = computed(() => pivotX - l1.value * tickPx)
const rightXFlat = computed(() => pivotX + l2.value * tickPx)

const tickMarks = computed(() => {
  const arr = []
  for (let i = -5; i <= 5; i++) {
    if (i !== 0) arr.push(i)
  }
  return arr
})

const leverType = computed(() => {
  if (l1.value > l2.value) return '省力杠杆（L₁ > L₂）'
  if (l1.value < l2.value) return '费力杠杆（L₁ < L₂）'
  return '等臂杠杆（L₁ = L₂）'
})

const balanceTip = computed(() => {
  if (balanced.value) return '两侧力矩相等，杠杆平衡。'
  if (netMoment.value > 0) return '左侧力矩更大，左端下沉。可增大 F₂ 或 L₂。'
  return '右侧力矩更大，右端下沉。可增大 F₁ 或 L₁。'
})

function forceArrowLen(f) {
  return 30 + f * 3
}
function arrowDownAt(x, y, color) {
  // downward arrow pointing to y
  const s = 8
  return `${x},${y} ${x-s*0.6},${y-s} ${x+s*0.6},${y-s}`
}
function apply(a,b,c,d) { f1.value=a; l1.value=b; f2.value=c; l2.value=d }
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
.status-pill { padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 700; }
.status-pill.ok { background: #e9fbf4; color: #059669; }
.status-pill.no { background: #fff6e6; color: #d97706; }
.svg-wrap { width: 100%; border: 1px solid #e8ecf2; border-radius: 10px; overflow: hidden; background: #fbfcfe; }
.plot { width: 100%; height: auto; display: block; }
.formula-bar { margin-top: 14px; padding: 12px 16px; background: #f0faf6; border-radius: 10px; border: 1px solid #d9efe6; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.formula-label { font-size: 13px; color: #4f7668; font-weight: 600; white-space: nowrap; }
.formula-main.small { font-size: 14px; font-weight: 700; color: #1f6a54; line-height: 1.6; font-family: var(--mono); }
.controls { display: flex; flex-direction: column; gap: 16px; }
.control-card { padding: 20px; }
.control-group { margin-bottom: 16px; padding-bottom: 14px; border-bottom: 1px dashed var(--border); }
.control-group:last-of-type { margin-bottom: 8px; }
.group-label { font-size: 12px; font-weight: 700; margin-bottom: 10px; display: inline-block; padding: 3px 10px; border-radius: 999px; }
.group-label.left { background: #e8f0ff; color: #4f7df3; }
.group-label.right { background: #e9fbf4; color: #059669; }
.control { margin-bottom: 14px; }
.control:last-child { margin-bottom: 0; }
.control-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
.control-head label { font-size: 13px; font-weight: 600; color: var(--text); }
.control-val { font-size: 13px; font-weight: 700; font-family: var(--mono); padding: 2px 8px; border-radius: 6px; min-width: 44px; text-align: right; }
.control-val.blue { color: #4f7df3; background: #f0f5ff; }
.control-val.green { color: #059669; background: #f0faf6; }
.presets { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding-top: 14px; border-top: 1px dashed var(--border); }
.presets-label { font-size: 12px; color: var(--muted); font-weight: 600; }
.props { display: flex; flex-direction: column; }
.prop { display: flex; justify-content: space-between; gap: 16px; padding: 10px 0; border-bottom: 1px solid #f0f3f7; font-size: 13px; }
.prop:last-child { border-bottom: none; padding-bottom: 0; }
.prop:first-of-type { padding-top: 0; }
.prop-k { color: var(--muted); white-space: nowrap; }
.prop-v { color: var(--text); font-weight: 600; text-align: right; }
.insight { background: #fffcf5; border-color: #f5ead6; }
.insight-list { margin: 0; padding-left: 18px; color: #5f5a4a; font-size: 13px; line-height: 1.85; }
.insight-list li { margin-bottom: 6px; }
.insight-list li:last-child { margin-bottom: 0; }
.insight-list b { color: #3d3a30; }
@media (max-width: 1100px) { .layout { grid-template-columns: 1fr; } }
</style>
