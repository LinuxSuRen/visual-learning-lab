<template>
  <div class="page">
    <div class="page-header">
      <div>
        <div class="page-badge pill math">数学 · 初中函数</div>
        <h1>一次函数 <MathFormula class="formula-title" formula="y = kx + b" /></h1>
        <p class="page-desc">
          调节斜率 k 和截距 b，观察直线的倾斜程度、升降趋势以及与坐标轴的交点。理解“k 决定方向，b 决定位置”。
        </p>
      </div>
    </div>

    <ParameterAnimation :parameters="demoParameters" />
    <div class="layout">
      <div class="viz card">
        <div class="viz-head">
          <div class="viz-title">函数图像</div>
          <div class="mode-note">拖动下方滑块实时变化</div>
        </div>
        <div class="svg-wrap">
          <svg :viewBox="`0 0 ${W} ${H}`" class="plot" @mousemove="onMouseMove" @mouseleave="hover=null">
            <defs>
              <pattern id="lgrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#eef2f7" stroke-width="1"/>
              </pattern>
            </defs>
            <rect x="0" y="0" :width="W" :height="H" fill="url(#lgrid)" rx="10" />
            <!-- axes -->
            <line :x1="pad" :y1="y0" :x2="W-pad" :y2="y0" stroke="#b7c5d8" stroke-width="1.5" />
            <line :x1="x0" :y1="pad" :x2="x0" :y2="H-pad" stroke="#b7c5d8" stroke-width="1.5" />
            <polyline :points="`${W-pad-6},${y0-4} ${W-pad},${y0} ${W-pad-6},${y0+4}`" fill="none" stroke="#b7c5d8" stroke-width="1.5"/>
            <polyline :points="`${x0-4},${pad+6} ${x0},${pad} ${x0+4},${pad+6}`" fill="none" stroke="#b7c5d8" stroke-width="1.5"/>
            <text :x="W-pad-2" :y="y0+18" font-size="13" fill="#7a8a9e" font-style="italic">x</text>
            <text :x="x0+10" :y="pad+10" font-size="13" fill="#7a8a9e" font-style="italic">y</text>
            <text :x="x0-14" :y="y0+16" font-size="12" fill="#97a5b6">O</text>

            <!-- ticks -->
            <g v-for="t in ticks" :key="'tx'+t">
              <line :x1="toSvgX(t)" :y1="y0-4" :x2="toSvgX(t)" :y2="y0+4" stroke="#b7c5d8" stroke-width="1"/>
              <text v-if="t !== 0" :x="toSvgX(t)" :y="y0+18" font-size="11" fill="#8a97aa" text-anchor="middle">{{ t }}</text>
            </g>
            <g v-for="t in ticks" :key="'ty'+t">
              <line :x1="x0-4" :y1="toSvgY(t)" :x2="x0+4" :y2="toSvgY(t)" stroke="#b7c5d8" stroke-width="1"/>
              <text v-if="t !== 0" :x="x0-10" :y="toSvgY(t)+4" font-size="11" fill="#8a97aa" text-anchor="end">{{ t }}</text>
            </g>

            <!-- line -->
            <line :x1="linePoints.x1" :y1="linePoints.y1" :x2="linePoints.x2" :y2="linePoints.y2"
              stroke="#4f7df3" stroke-width="3" stroke-linecap="round"/>

            <!-- slope triangle -->
            <g v-if="showSlope && Math.abs(k) > 0.001">
              <line :x1="toSvgX(slopeBase.x)" :y1="toSvgY(slopeBase.y)" :x2="toSvgX(slopeBase.x+1)" :y2="toSvgY(slopeBase.y)" stroke="#f59e0b" stroke-width="2"/>
              <line :x1="toSvgX(slopeBase.x+1)" :y1="toSvgY(slopeBase.y)" :x2="toSvgX(slopeBase.x+1)" :y2="toSvgY(slopeBase.y+k)" stroke="#10b981" stroke-width="2"/>
              <line :x1="toSvgX(slopeBase.x)" :y1="toSvgY(slopeBase.y)" :x2="toSvgX(slopeBase.x+1)" :y2="toSvgY(slopeBase.y+k)" stroke="#4f7df3" stroke-width="1.5" stroke-dasharray="5 4"/>
              <text :x="toSvgX(slopeBase.x+0.5)" :y="toSvgY(slopeBase.y) + (k>=0?18:-8)" font-size="12" fill="#b45309" text-anchor="middle">1</text>
              <text :x="toSvgX(slopeBase.x+1) + 8" :y="toSvgY(slopeBase.y + k/2) + 4" font-size="12" fill="#059669">{{ fmt(k) }}</text>
            </g>

            <!-- intercepts -->
            <g v-if="inRange(0, b)">
              <circle :cx="toSvgX(0)" :cy="toSvgY(b)" r="5" fill="#8b5cf6"/>
              <text :x="toSvgX(0)+10" :y="toSvgY(b)-10" font-size="12" fill="#7c3aed" font-weight="600">与y轴 (0, {{ fmt(b) }})</text>
            </g>
            <g v-if="Math.abs(k) > 0.001 && inRange(xIntercept, 0)">
              <circle :cx="toSvgX(xIntercept)" :cy="toSvgY(0)" r="5" fill="#10b981"/>
              <text :x="toSvgX(xIntercept)" :y="toSvgY(0)-12" font-size="12" fill="#059669" text-anchor="middle" font-weight="600">与x轴 ({{ fmt(xIntercept) }}, 0)</text>
            </g>

            <!-- comparison line -->
            <g v-if="showCompare">
              <line :x1="cmpLine.x1" :y1="cmpLine.y1" :x2="cmpLine.x2" :y2="cmpLine.y2"
                stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="8 5" stroke-linecap="round"/>
              <text :x="W-pad-140" :y="pad+24" font-size="12" fill="#d97706">对比：y = {{ fmt(compareK) }}x + {{ fmt(compareB) }}</text>
            </g>

            <!-- hover -->
            <g v-if="hover">
              <line :x1="hover.sx" :y1="y0" :x2="hover.sx" :y2="hover.sy" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>
              <line :x1="x0" :y1="hover.sy" :x2="hover.sx" :y2="hover.sy" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>
              <circle :cx="hover.sx" :cy="hover.sy" r="4" fill="#4f7df3" stroke="#fff" stroke-width="2"/>
              <g :transform="`translate(${Math.min(hover.sx+10, W-150)}, ${Math.max(hover.sy-44, pad)})`">
                <rect x="0" y="0" width="120" height="34" rx="8" fill="rgba(31,42,68,0.9)"/>
                <text x="10" y="15" font-size="11" fill="#dbe7ff">x = {{ fmt(hover.x) }}</text>
                <text x="10" y="28" font-size="11" fill="#dbe7ff">y = {{ fmt(hover.y) }}</text>
              </g>
            </g>
          </svg>
        </div>
        <div class="formula-bar">
          <span class="formula-label">当前函数：</span>
          <MathFormula class="formula-main" :formula="formulaText" />
        </div>
      </div>

      <div class="controls">
        <div class="card control-card">
          <h3 class="section-title"><span class="dot"></span>调节参数</h3>
          <div class="control">
            <div class="control-head">
              <label>k <span class="control-name">（斜率）</span></label>
              <span class="control-val">{{ k.toFixed(2) }}</span>
            </div>
            <input type="range" min="-5" max="5" step="0.1" v-model.number="k" />
            <div class="control-hint">k &gt; 0 时上升，k &lt; 0 时下降，|k| 越大越陡。</div>
          </div>
          <div class="control">
            <div class="control-head">
              <label>b <span class="control-name">（截距）</span></label>
              <span class="control-val">{{ b.toFixed(2) }}</span>
            </div>
            <input type="range" min="-8" max="8" step="0.1" v-model.number="b" />
            <div class="control-hint">直线与 y 轴交点为 (0, b)，控制上下平移。</div>
          </div>

          <div class="toggles">
            <label class="check-label"><input type="checkbox" v-model="showSlope" /> 显示斜率三角形</label>
            <label class="check-label"><input type="checkbox" v-model="showCompare" /> 显示对比函数 y=x</label>
          </div>

          <div class="presets">
            <span class="presets-label">试一试：</span>
            <button class="btn sm" @click="apply(1,0)"><MathFormula formula="y=x" /></button>
            <button class="btn sm" @click="apply(2,1)"><MathFormula formula="y=2x+1" /></button>
            <button class="btn sm" @click="apply(-1,3)">下降</button>
            <button class="btn sm" @click="apply(0,2)">水平线</button>
          </div>
        </div>

        <div class="card control-card">
          <h3 class="section-title"><span class="dot" style="background:#10b981"></span>关键特征</h3>
          <div class="props">
            <div class="prop"><span class="prop-k">函数类型</span><span class="prop-v">{{ funcType }}</span></div>
            <div class="prop"><span class="prop-k">单调性</span><span class="prop-v">{{ monotonicity }}</span></div>
            <div class="prop"><span class="prop-k">与 y 轴交点</span><span class="prop-v">(0, {{ fmt(b) }})</span></div>
            <div class="prop"><span class="prop-k">与 x 轴交点</span><span class="prop-v">{{ Math.abs(k) < 0.001 ? (Math.abs(b) < 0.001 ? '无数个' : '无') : `(${fmt(xIntercept)}, 0)` }}</span></div>
            <div class="prop"><span class="prop-k">经过象限</span><span class="prop-v">{{ quadrants }}</span></div>
            <div class="prop"><span class="prop-k">倾斜角趋势</span><span class="prop-v">{{ angleText }}</span></div>
          </div>
        </div>

        <div class="card control-card insight">
          <h3 class="section-title"><span class="dot" style="background:#f59e0b"></span>观察要点</h3>
          <ul class="insight-list">
            <li v-if="k > 0"><b>k={{ fmt(k) }} &gt; 0</b>：y 随 x 增大而增大，直线从左到右上升。</li>
            <li v-else-if="k < 0"><b>k={{ fmt(k) }} &lt; 0</b>：y 随 x 增大而减小，直线从左到右下降。</li>
            <li v-else><b>k=0</b>：函数值恒为 {{ fmt(b) }}，图像是水平直线。</li>
            <li>改变 <b>b</b> 时，直线上下平移，但倾斜程度不变。</li>
            <li>当 b=0 时，直线经过原点，是<b>正比例函数</b> y={{ fmt(k) }}x。</li>
            <li>斜率 k 的意义：x 每增加 1，y 增加 <b>{{ fmt(k) }}</b>。</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ParameterAnimation from '../../components/ParameterAnimation.vue'
import MathFormula from '../../components/MathFormula.vue'

const W = 720
const H = 520
const pad = 40
const xMin = -10
const xMax = 10
const yMin = -10
const yMax = 10

const k = ref(1.5)
const b = ref(-1)
const demoParameters = [
  { label: '斜率 k', state: k, min: -5, max: 5, step: 0.1 },
  { label: '截距 b', state: b, min: -8, max: 8, step: 0.1 },
]
const hover = ref(null)
const showSlope = ref(true)
const showCompare = ref(false)
const compareK = 1
const compareB = 0

const plotW = W - pad * 2
const plotH = H - pad * 2
const x0 = pad + ((0 - xMin) / (xMax - xMin)) * plotW
const y0 = pad + ((yMax - 0) / (yMax - yMin)) * plotH

function toSvgX(x) { return pad + ((x - xMin) / (xMax - xMin)) * plotW }
function toSvgY(y) { return pad + ((yMax - y) / (yMax - yMin)) * plotH }
function fromSvgX(sx) { return xMin + ((sx - pad) / plotW) * (xMax - xMin) }
function inRange(x, y) { return x >= xMin - 1 && x <= xMax + 1 && y >= yMin - 1 && y <= yMax + 1 }
function fmt(n) {
  const r = Math.round(n * 100) / 100
  if (Math.abs(r - Math.round(r)) < 1e-9) return String(Math.round(r))
  return r.toFixed(2).replace(/\.?0+$/, '')
}

const ticks = computed(() => {
  const a = []
  for (let i = -10; i <= 10; i += 2) a.push(i)
  return a
})

const xIntercept = computed(() => (Math.abs(k.value) < 0.001 ? Infinity : -b.value / k.value))

function lineFor(kk, bb) {
  // compute intersection with plot box in math coords
  const pts = []
  const candidates = [
    { x: xMin, y: kk * xMin + bb },
    { x: xMax, y: kk * xMax + bb },
    { x: kk === 0 ? null : (yMin - bb) / kk, y: yMin },
    { x: kk === 0 ? null : (yMax - bb) / kk, y: yMax },
  ]
  for (const p of candidates) {
    if (p.x === null || !isFinite(p.x)) continue
    if (p.x >= xMin - 0.01 && p.x <= xMax + 0.01 && p.y >= yMin - 0.01 && p.y <= yMax + 0.01) {
      pts.push({ x: Math.max(xMin, Math.min(xMax, p.x)), y: Math.max(yMin, Math.min(yMax, p.y)) })
    }
  }
  // dedupe
  const uniq = []
  for (const p of pts) {
    if (!uniq.some(q => Math.abs(q.x - p.x) < 0.01 && Math.abs(q.y - p.y) < 0.01)) uniq.push(p)
  }
  if (uniq.length < 2) return { x1: 0, y1: 0, x2: 0, y2: 0 }
  // pick two farthest
  let best = [uniq[0], uniq[1]], bestD = -1
  for (let i = 0; i < uniq.length; i++) {
    for (let j = i + 1; j < uniq.length; j++) {
      const d = (uniq[i].x - uniq[j].x) ** 2 + (uniq[i].y - uniq[j].y) ** 2
      if (d > bestD) { bestD = d; best = [uniq[i], uniq[j]] }
    }
  }
  return { x1: toSvgX(best[0].x), y1: toSvgY(best[0].y), x2: toSvgX(best[1].x), y2: toSvgY(best[1].y) }
}

const linePoints = computed(() => lineFor(k.value, b.value))
const cmpLine = computed(() => lineFor(compareK, compareB))

const slopeBase = computed(() => {
  // place slope triangle near a visible point
  let bx = 0
  if (bx < xMin + 1) bx = Math.ceil(xMin + 1)
  if (bx > xMax - 2) bx = Math.floor(xMax - 2)
  // prefer a point where triangle stays in view
  const candidates = [0, -2, 2, -4, 4]
  for (const c of candidates) {
    const y = k.value * c + b.value
    const y2 = k.value * (c + 1) + b.value
    if (c >= xMin && c + 1 <= xMax && y >= yMin && y <= yMax && y2 >= yMin && y2 <= yMax) {
      return { x: c, y }
    }
  }
  return { x: bx, y: k.value * bx + b.value }
})

const formulaText = computed(() => {
  const kk = k.value
  const bb = b.value
  if (Math.abs(kk) < 0.001) return `y = ${fmt(bb)}`
  let s = 'y = '
  const sign = kk < 0 ? '-' : ''
  const abs = Math.abs(kk)
  s += `${sign}${abs === 1 ? '' : fmt(abs)}x`
  if (bb > 0.001) s += ` + ${fmt(bb)}`
  else if (bb < -0.001) s += ` - ${fmt(Math.abs(bb))}`
  return s
})

const funcType = computed(() => {
  if (Math.abs(k.value) < 0.001) return '常函数（水平线）'
  if (Math.abs(b.value) < 0.001) return '正比例函数'
  return '一次函数'
})
const monotonicity = computed(() => {
  if (Math.abs(k.value) < 0.001) return '恒定（不增不减）'
  return k.value > 0 ? '增函数（从左到右上升）' : '减函数（从左到右下降）'
})
const quadrants = computed(() => {
  if (Math.abs(k.value) < 0.001) {
    if (Math.abs(b.value) < 0.001) return 'x 轴'
    return b.value > 0 ? '一、二象限' : '三、四象限'
  }
  if (Math.abs(b.value) < 0.001) return k.value > 0 ? '一、三象限' : '二、四象限'
  if (k.value > 0) return b.value > 0 ? '一、二、三象限' : '一、三、四象限'
  return b.value > 0 ? '一、二、四象限' : '二、三、四象限'
})
const angleText = computed(() => {
  if (Math.abs(k.value) < 0.001) return '0°（与 x 轴平行）'
  const ang = Math.atan(k.value) * 180 / Math.PI
  if (ang > 0) return `${ang.toFixed(1)}°（锐角，向上倾斜）`
  return `${(ang + 180).toFixed(1)}°（钝角，向下倾斜）`
})

function apply(kk, bb) { k.value = kk; b.value = bb }
function onMouseMove(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  const sx = ((e.clientX - rect.left) / rect.width) * W
  const x = fromSvgX(sx)
  if (x < xMin || x > xMax) { hover.value = null; return }
  const y = k.value * x + b.value
  if (y < yMin - 1 || y > yMax + 1) { hover.value = null; return }
  hover.value = { x, y, sx: toSvgX(x), sy: toSvgY(y) }
}
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 20px; }
.page-badge { margin-bottom: 10px; }
.page-header h1 { margin: 0 0 8px 0; font-size: 28px; font-weight: 800; color: #1a2540; display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap; }
.formula-title { font-size: 18px; font-weight: 600; color: #6b7ea8; font-family: "Times New Roman", Georgia, serif; font-style: italic; }
.page-desc { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.75; max-width: 900px; }
.layout { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(340px, 1fr); gap: 20px; align-items: start; }
.viz { padding: 20px; }
.viz-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; gap: 12px; flex-wrap: wrap; }
.viz-title { font-size: 15px; font-weight: 700; color: var(--text); }
.mode-note { font-size: 12px; color: #8a96a8; }
.svg-wrap { width: 100%; border: 1px solid #e8ecf2; border-radius: 10px; overflow: hidden; background: #fbfcfe; }
.plot { width: 100%; height: auto; display: block; }
.formula-bar { margin-top: 14px; padding: 12px 16px; background: #f6f8fc; border-radius: 10px; border: 1px solid #edf0f5; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.formula-label { font-size: 13px; color: var(--muted); font-weight: 600; }
.formula-main { font-size: 22px; font-weight: 700; color: #2f5fd6; font-family: "Times New Roman", Georgia, serif; letter-spacing: 0.5px; }
.controls { display: flex; flex-direction: column; gap: 16px; }
.control-card { padding: 20px; }
.control { margin-bottom: 18px; }
.control:last-of-type { margin-bottom: 14px; }
.control-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
.control-head label { font-size: 15px; font-weight: 700; color: var(--text); font-family: "Times New Roman", Georgia, serif; font-style: italic; }
.control-name { font-style: normal; font-weight: 500; color: var(--muted); font-size: 12px; font-family: var(--font); margin-left: 4px; }
.control-val { font-size: 14px; font-weight: 700; color: var(--primary); font-family: var(--mono); background: #f3f6fb; padding: 2px 8px; border-radius: 6px; min-width: 56px; text-align: right; }
.control-hint { margin-top: 6px; font-size: 12px; color: #8593a6; line-height: 1.6; }
.toggles { display: flex; flex-direction: column; gap: 8px; padding: 10px 0 6px; }
.check-label { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text); cursor: pointer; }
.check-label input { accent-color: var(--primary); width: 16px; height: 16px; }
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
