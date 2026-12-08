<template>
  <div class="page">
    <div class="page-header">
      <div>
        <div class="page-badge pill math">数学 · 初中函数</div>
        <h1>二次函数抛物线 <MathFormula class="formula-title" formula="y = ax^2 + bx + c" /></h1>
        <p class="page-desc">
          拖动参数，观察抛物线的开口方向、宽窄、顶点位置和对称轴如何变化。理解每个系数对图像的影响。
        </p>
      </div>
    </div>

    <ParameterAnimation :parameters="demoParameters" />
    <div class="layout">
      <div class="viz card">
        <div class="viz-head">
          <div class="viz-title">函数图像</div>
          <div class="mode-tabs">
            <button class="tab" :class="{ active: mode === 'standard' }" @click="mode = 'standard'">一般式</button>
            <button class="tab" :class="{ active: mode === 'vertex' }" @click="switchToVertex">顶点式</button>
          </div>
        </div>
        <div class="svg-wrap">
          <svg :viewBox="`0 0 ${W} ${H}`" class="plot" @mousemove="onMouseMove" @mouseleave="hover = null">
            <defs>
              <pattern id="pgrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#eef2f7" stroke-width="1"/>
              </pattern>
            </defs>
            <rect x="0" y="0" :width="W" :height="H" fill="url(#pgrid)" rx="10" />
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
            <g v-for="t in yTicks" :key="'ty'+t">
              <line :x1="x0-4" :y1="toSvgY(t)" :x2="x0+4" :y2="toSvgY(t)" stroke="#b7c5d8" stroke-width="1"/>
              <text v-if="t !== 0" :x="x0-10" :y="toSvgY(t)+4" font-size="11" fill="#8a97aa" text-anchor="end">{{ t }}</text>
            </g>

            <!-- axis of symmetry -->
            <line v-if="isFinite(axisX)"
              :x1="toSvgX(axisX)" :y1="pad" :x2="toSvgX(axisX)" :y2="H-pad"
              stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.8"/>
            <text v-if="isFinite(axisX) && inViewX(axisX)"
              :x="toSvgX(axisX)+6" :y="pad+16" font-size="12" fill="#d97706">对称轴 x={{ fmt(axisX) }}</text>

            <!-- parabola -->
            <path :d="parabolaPath" fill="none" stroke="#4f7df3" stroke-width="3" stroke-linecap="round" />

            <!-- roots -->
            <g v-for="(r, i) in roots" :key="'r'+i">
              <circle v-if="inViewX(r) && inViewY(0)" :cx="toSvgX(r)" :cy="toSvgY(0)" r="5" fill="#10b981" />
              <text v-if="inViewX(r)" :x="toSvgX(r)" :y="toSvgY(0)-10" font-size="12" fill="#059669" text-anchor="middle">
                {{ rootLabels[i] }}({{ fmt(r) }}, 0)
              </text>
            </g>

            <!-- vertex -->
            <g v-if="isFinite(vertex.x) && isFinite(vertex.y)">
              <circle :cx="toSvgX(vertex.x)" :cy="toSvgY(vertex.y)" r="5.5" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
              <text :x="toSvgX(vertex.x) + (vertex.y > 3 ? 8 : 8)" :y="toSvgY(vertex.y) + (a > 0 ? 20 : -12)"
                font-size="12" fill="#b45309" font-weight="600">
                顶点 ({{ fmt(vertex.x) }}, {{ fmt(vertex.y) }})
              </text>
            </g>

            <!-- y-intercept -->
            <g v-if="inViewY(c) && Math.abs(c) > 0.01">
              <circle :cx="toSvgX(0)" :cy="toSvgY(c)" r="4" fill="#8b5cf6" />
              <text :x="toSvgX(0)+8" :y="toSvgY(c)-8" font-size="11" fill="#7c3aed">(0, {{ fmt(c) }})</text>
            </g>

            <!-- hover point -->
            <g v-if="hover">
              <line :x1="hover.sx" :y1="y0" :x2="hover.sx" :y2="hover.sy" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>
              <line :x1="x0" :y1="hover.sy" :x2="hover.sx" :y2="hover.sy" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>
              <circle :cx="hover.sx" :cy="hover.sy" r="4" fill="#4f7df3" stroke="#fff" stroke-width="2"/>
              <g :transform="`translate(${Math.min(hover.sx+10, W-150)}, ${Math.max(hover.sy-48, pad)})`">
                <rect x="0" y="0" width="140" height="38" rx="8" fill="rgba(31,42,68,0.9)"/>
                <text x="10" y="16" font-size="11" fill="#dbe7ff">x = {{ fmt(hover.x) }}, y = {{ fmt(hover.y) }}</text>
                <text x="10" y="31" font-size="10" fill="#a9bad6">拖动滑块改变图像</text>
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
              <label>a <span class="control-name">（二次项系数）</span></label>
              <span class="control-val" :class="{ negative: a < 0 }">{{ a.toFixed(2) }}</span>
            </div>
            <input type="range" min="-3" max="3" step="0.1" v-model.number="a" />
            <div class="control-hint">决定开口方向和宽窄。a &gt; 0 开口向上，a &lt; 0 开口向下，|a| 越大越窄。</div>
          </div>

          <div class="control">
            <div class="control-head">
              <label>b <span class="control-name">（一次项系数）</span></label>
              <span class="control-val">{{ b.toFixed(2) }}</span>
            </div>
            <input type="range" min="-6" max="6" step="0.1" v-model.number="b" />
            <div class="control-hint">与 a 共同决定对称轴位置：x = -b/(2a)。</div>
          </div>

          <div class="control">
            <div class="control-head">
              <label>c <span class="control-name">（常数项）</span></label>
              <span class="control-val">{{ c.toFixed(2) }}</span>
            </div>
            <input type="range" min="-8" max="8" step="0.1" v-model.number="c" />
            <div class="control-hint">决定与 y 轴交点 (0, c)，控制图像上下平移。</div>
          </div>

          <div class="presets">
            <span class="presets-label">试一试：</span>
            <button class="btn sm" @click="applyPreset(1,0,0)"><MathFormula formula="y=x^2" /></button>
            <button class="btn sm" @click="applyPreset(-1,0,4)">开口向下</button>
            <button class="btn sm" @click="applyPreset(1,-4,3)">有两个零点</button>
            <button class="btn sm" @click="applyPreset(0.5,0,2)">无零点</button>
          </div>
        </div>

        <div class="card control-card">
          <h3 class="section-title"><span class="dot" style="background:#10b981"></span>关键特征</h3>
          <div class="props">
            <div class="prop">
              <span class="prop-k">开口方向</span>
              <span class="prop-v" :class="a === 0 ? 'warn' : ''">{{ a === 0 ? 'a=0，不是抛物线' : (a > 0 ? '向上（a > 0）' : '向下（a < 0）') }}</span>
            </div>
            <div class="prop">
              <span class="prop-k">对称轴</span>
              <span class="prop-v">{{ isFinite(axisX) ? `x = ${fmt(axisX)}` : '—' }}</span>
            </div>
            <div class="prop">
              <span class="prop-k">顶点坐标</span>
              <span class="prop-v">{{ isFinite(vertex.x) ? `(${fmt(vertex.x)}, ${fmt(vertex.y)})` : '—' }}</span>
            </div>
            <div class="prop">
              <span class="prop-k">与 y 轴交点</span>
              <span class="prop-v">(0, {{ fmt(c) }})</span>
            </div>
            <div class="prop">
              <span class="prop-k">与 x 轴交点</span>
              <span class="prop-v">{{ rootsText }}</span>
            </div>
            <div class="prop">
              <span class="prop-k">判别式 Δ</span>
              <span class="prop-v">{{ isFinite(delta) ? fmt(delta) : '—' }} <span class="prop-note">{{ deltaNote }}</span></span>
            </div>
            <div class="prop">
              <span class="prop-k">最值</span>
              <span class="prop-v">{{ extremeText }}</span>
            </div>
          </div>
        </div>

        <div class="card control-card insight">
          <h3 class="section-title"><span class="dot" style="background:#f59e0b"></span>观察要点</h3>
          <ul class="insight-list">
            <li v-if="a > 0">当前 <b>a = {{ a.toFixed(2) }} &gt; 0</b>，抛物线开口向上，顶点是<b>最低点</b>。</li>
            <li v-else-if="a < 0">当前 <b>a = {{ a.toFixed(2) }} &lt; 0</b>，抛物线开口向下，顶点是<b>最高点</b>。</li>
            <li v-else><b>a = 0</b> 时二次项消失，图像退化为直线（不是抛物线）。</li>
            <li v-if="isFinite(axisX)">对称轴 <b>x = {{ fmt(axisX) }}</b>，抛物线上关于它对称的两点函数值相等。</li>
            <li v-if="roots.length === 2">Δ &gt; 0，图像与 x 轴有<b>两个交点</b>，对应方程有两个不同实根。</li>
            <li v-else-if="roots.length === 1">Δ = 0，图像与 x 轴<b>相切</b>（只有一个交点），对应方程有两个相等实根。</li>
            <li v-else-if="a !== 0">Δ &lt; 0，图像与 x 轴<b>没有交点</b>，对应方程无实数根。</li>
            <li>把 b、c 固定，增大 |a|，观察抛物线是变“瘦”还是变“胖”？</li>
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

const a = ref(1)
const b = ref(0)
const c = ref(-2)
const demoParameters = [
  { label: '系数 b', state: b, min: -6, max: 6, step: 0.1 },
  { label: '系数 c', state: c, min: -8, max: 8, step: 0.1 },
]
const mode = ref('standard')
const hover = ref(null)

const plotW = W - pad * 2
const plotH = H - pad * 2
const x0 = pad + ((0 - xMin) / (xMax - xMin)) * plotW
const y0 = pad + ((yMax - 0) / (yMax - yMin)) * plotH

function toSvgX(x) { return pad + ((x - xMin) / (xMax - xMin)) * plotW }
function toSvgY(y) { return pad + ((yMax - y) / (yMax - yMin)) * plotH }
function fromSvgX(sx) { return xMin + ((sx - pad) / plotW) * (xMax - xMin) }
function inViewX(x) { return x >= xMin - 1 && x <= xMax + 1 }
function inViewY(y) { return y >= yMin - 1 && y <= yMax + 1 }

const ticks = computed(() => {
  const arr = []
  for (let i = -10; i <= 10; i += 2) arr.push(i)
  return arr
})
const yTicks = computed(() => {
  const arr = []
  for (let i = -10; i <= 10; i += 2) arr.push(i)
  return arr
})

const axisX = computed(() => (a.value === 0 ? Infinity : -b.value / (2 * a.value)))
const vertex = computed(() => {
  if (a.value === 0) return { x: Infinity, y: Infinity }
  const vx = -b.value / (2 * a.value)
  const vy = a.value * vx * vx + b.value * vx + c.value
  return { x: vx, y: vy }
})
const delta = computed(() => b.value * b.value - 4 * a.value * c.value)

const roots = computed(() => {
  if (a.value === 0) {
    if (b.value === 0) return []
    return [-c.value / b.value]
  }
  const d = delta.value
  if (d < -1e-9) return []
  if (Math.abs(d) < 1e-9) return [axisX.value]
  const sqrtD = Math.sqrt(d)
  return [(-b.value - sqrtD) / (2 * a.value), (-b.value + sqrtD) / (2 * a.value)].sort((p, q) => p - q)
})
const rootLabels = computed(() => roots.value.length === 2 ? ['x₁', 'x₂'] : ['x'])

const rootsText = computed(() => {
  if (a.value === 0) {
    if (b.value === 0) return c.value === 0 ? '无数个' : '无'
    return `(${fmt(-c.value / b.value)}, 0)`
  }
  if (roots.value.length === 0) return '无（不相交）'
  if (roots.value.length === 1) return `(${fmt(roots.value[0])}, 0)（相切）`
  return `(${fmt(roots.value[0])}, 0), (${fmt(roots.value[1])}, 0)`
})

const deltaNote = computed(() => {
  if (a.value === 0) return ''
  if (delta.value > 1e-9) return '（> 0，两个根）'
  if (delta.value < -1e-9) return '（< 0，无实根）'
  return '（= 0，一个根）'
})

const extremeText = computed(() => {
  if (a.value === 0) return '—'
  if (a.value > 0) return `当 x=${fmt(vertex.value.x)} 时，有最小值 ${fmt(vertex.value.y)}`
  return `当 x=${fmt(vertex.value.x)} 时，有最大值 ${fmt(vertex.value.y)}`
})

const parabolaPath = computed(() => {
  const points = []
  const steps = 600
  for (let i = 0; i <= steps; i++) {
    const x = xMin + (i / steps) * (xMax - xMin)
    const y = a.value * x * x + b.value * x + c.value
    // clamp to avoid wild SVG coords
    const sy = toSvgY(y)
    if (sy < -500 || sy > H + 500) {
      if (points.length && points[points.length - 1] !== null) points.push(null)
      continue
    }
    points.push([toSvgX(x), sy])
  }
  let d = ''
  let penDown = false
  for (const p of points) {
    if (p === null) { penDown = false; continue }
    if (!penDown) { d += `M ${p[0].toFixed(2)} ${p[1].toFixed(2)} `; penDown = true }
    else { d += `L ${p[0].toFixed(2)} ${p[1].toFixed(2)} ` }
  }
  return d
})

const formulaText = computed(() => {
  const aa = a.value
  const bb = b.value
  const cc = c.value
  if (aa === 0 && bb === 0) return `y = ${fmt(cc)}`
  let s = 'y = '
  let first = true
  if (aa !== 0) {
    const sign = aa < 0 ? '-' : ''
    const abs = Math.abs(aa)
    const coeff = abs === 1 ? '' : fmtNum(abs)
    s += `${sign}${coeff}x^{2}`
    first = false
  }
  if (bb !== 0) {
    const sign = bb < 0 ? ' - ' : (first ? '' : ' + ')
    const abs = Math.abs(bb)
    const coeff = abs === 1 ? '' : fmtNum(abs)
    s += `${sign}${coeff}x`
    first = false
  }
  if (cc !== 0 || first) {
    const sign = cc < 0 ? ' - ' : (first ? '' : ' + ')
    s += `${sign}${fmtNum(Math.abs(cc))}`
  }
  return s
})

function fmtNum(n) {
  const r = Math.round(n * 100) / 100
  if (Math.abs(r - Math.round(r)) < 1e-9) return String(Math.round(r))
  return r.toFixed(2).replace(/\.?0+$/, '')
}
function fmt(n) {
  if (!isFinite(n)) return '—'
  const r = Math.round(n * 100) / 100
  if (Math.abs(r - Math.round(r)) < 1e-9) return String(Math.round(r))
  return r.toFixed(2).replace(/\.?0+$/, '')
}

function applyPreset(pa, pb, pc) {
  a.value = pa
  b.value = pb
  c.value = pc
}

function switchToVertex() {
  mode.value = 'vertex'
  // keep values, just a label toggle in this simple version
  setTimeout(() => { mode.value = 'standard' }, 1200)
}

function onMouseMove(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  const sx = ((e.clientX - rect.left) / rect.width) * W
  const x = fromSvgX(sx)
  if (x < xMin || x > xMax) { hover.value = null; return }
  const y = a.value * x * x + b.value * x + c.value
  if (y < yMin - 2 || y > yMax + 2) { hover.value = null; return }
  hover.value = { x, y, sx: toSvgX(x), sy: toSvgY(y) }
}
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 20px; }
.page-badge { margin-bottom: 10px; }
.page-header h1 {
  margin: 0 0 8px 0;
  font-size: 28px;
  font-weight: 800;
  color: #1a2540;
  display: flex;
  align-items: baseline;
  gap: 14px;
  flex-wrap: wrap;
}
.formula-title {
  font-size: 18px;
  font-weight: 600;
  color: #6b7ea8;
  font-family: "Times New Roman", Georgia, serif;
  font-style: italic;
}
.page-desc { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.75; max-width: 900px; }

.layout {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(340px, 1fr);
  gap: 20px;
  align-items: start;
}
.viz { padding: 20px; }
.viz-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
  gap: 12px;
  flex-wrap: wrap;
}
.viz-title { font-size: 15px; font-weight: 700; color: var(--text); }
.mode-tabs { display: flex; gap: 6px; }
.tab {
  padding: 6px 14px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: #fff;
  color: var(--muted);
  font-size: 13px;
  font-family: inherit;
}
.tab.active {
  background: var(--primary-light);
  color: var(--primary);
  border-color: #c9d8fb;
  font-weight: 600;
}
.svg-wrap {
  width: 100%;
  border: 1px solid #e8ecf2;
  border-radius: 10px;
  overflow: hidden;
  background: #fbfcfe;
}
.plot { width: 100%; height: auto; display: block; }
.formula-bar {
  margin-top: 14px;
  padding: 12px 16px;
  background: #f6f8fc;
  border-radius: 10px;
  border: 1px solid #edf0f5;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.formula-label { font-size: 13px; color: var(--muted); font-weight: 600; }
.formula-main {
  font-size: 22px;
  font-weight: 700;
  color: #2f5fd6;
  font-family: "Times New Roman", Georgia, serif;
  letter-spacing: 0.5px;
}

.controls { display: flex; flex-direction: column; gap: 16px; }
.control-card { padding: 20px; }
.control { margin-bottom: 18px; }
.control:last-of-type { margin-bottom: 14px; }
.control-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 8px;
}
.control-head label { font-size: 15px; font-weight: 700; color: var(--text); font-family: "Times New Roman", Georgia, serif; font-style: italic; }
.control-name { font-style: normal; font-weight: 500; color: var(--muted); font-size: 12px; font-family: var(--font); margin-left: 4px; }
.control-val {
  font-size: 14px;
  font-weight: 700;
  color: var(--primary);
  font-family: var(--mono);
  background: #f3f6fb;
  padding: 2px 8px;
  border-radius: 6px;
  min-width: 56px;
  text-align: right;
}
.control-val.negative { color: #dc5a5a; }
.control-hint { margin-top: 6px; font-size: 12px; color: #8593a6; line-height: 1.6; }

.presets {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding-top: 14px;
  border-top: 1px dashed var(--border);
}
.presets-label { font-size: 12px; color: var(--muted); font-weight: 600; }

.props { display: flex; flex-direction: column; gap: 0; }
.prop {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 0;
  border-bottom: 1px solid #f0f3f7;
  font-size: 13px;
}
.prop:last-child { border-bottom: none; padding-bottom: 0; }
.prop:first-of-type { padding-top: 0; }
.prop-k { color: var(--muted); white-space: nowrap; }
.prop-v { color: var(--text); font-weight: 600; text-align: right; }
.prop-v.warn { color: #d97706; }
.prop-note { font-weight: 500; color: #8593a6; font-size: 12px; margin-left: 4px; }

.insight { background: #fffcf5; border-color: #f5ead6; }
.insight-list {
  margin: 0;
  padding-left: 18px;
  color: #5f5a4a;
  font-size: 13px;
  line-height: 1.85;
}
.insight-list li { margin-bottom: 6px; }
.insight-list li:last-child { margin-bottom: 0; }
.insight-list b { color: #3d3a30; }

@media (max-width: 1100px) {
  .layout { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .page-header h1 { font-size: 22px; }
  .formula-main { font-size: 18px; }
}
</style>
