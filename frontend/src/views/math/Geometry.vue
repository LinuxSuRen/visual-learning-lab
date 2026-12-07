<template>
  <div class="page">
    <div class="page-header">
      <div>
        <div class="page-badge pill math">数学 · 初中几何</div>
        <h1>几何图形变换</h1>
        <p class="page-desc">
          选择平移、旋转或轴对称，观察三角形的变换过程。理解全等变换：图形的形状和大小不变，只是位置或方向改变。
        </p>
      </div>
    </div>

    <ParameterAnimation v-if="mode !== 'reflect'" :key="mode" :parameters="mode === 'translate' ? translationParameters : rotationParameters" />
    <div class="layout">
      <div class="viz card">
        <div class="viz-head">
          <div class="viz-title">变换演示</div>
          <div class="mode-tabs">
            <button class="tab" :class="{ active: mode === 'translate' }" @click="mode='translate'">平移</button>
            <button class="tab" :class="{ active: mode === 'rotate' }" @click="mode='rotate'">旋转</button>
            <button class="tab" :class="{ active: mode === 'reflect' }" @click="mode='reflect'">轴对称</button>
          </div>
        </div>
        <div class="svg-wrap">
          <svg :viewBox="`0 0 ${W} ${H}`" class="plot">
            <defs>
              <pattern id="ggrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#eef2f7" stroke-width="1"/>
              </pattern>
            </defs>
            <rect x="0" y="0" :width="W" :height="H" fill="url(#ggrid)" rx="10" />
            <!-- axes -->
            <line :x1="pad" :y1="y0" :x2="W-pad" :y2="y0" stroke="#b7c5d8" stroke-width="1.5" />
            <line :x1="x0" :y1="pad" :x2="x0" :y2="H-pad" stroke="#b7c5d8" stroke-width="1.5" />
            <polyline :points="`${W-pad-6},${y0-4} ${W-pad},${y0} ${W-pad-6},${y0+4}`" fill="none" stroke="#b7c5d8" stroke-width="1.5"/>
            <polyline :points="`${x0-4},${pad+6} ${x0},${pad} ${x0+4},${pad+6}`" fill="none" stroke="#b7c5d8" stroke-width="1.5"/>
            <text :x="W-pad-2" :y="y0+18" font-size="13" fill="#7a8a9e" font-style="italic">x</text>
            <text :x="x0+10" :y="pad+10" font-size="13" fill="#7a8a9e" font-style="italic">y</text>
            <text :x="x0-14" :y="y0+16" font-size="12" fill="#97a5b6">O</text>

            <!-- ticks -->
            <g v-for="t in ticks" :key="'gx'+t">
              <line :x1="toSvgX(t)" :y1="y0-4" :x2="toSvgX(t)" :y2="y0+4" stroke="#b7c5d8" stroke-width="1"/>
              <text v-if="t!==0" :x="toSvgX(t)" :y="y0+18" font-size="11" fill="#8a97aa" text-anchor="middle">{{ t }}</text>
            </g>
            <g v-for="t in ticks" :key="'gy'+t">
              <line :x1="x0-4" :y1="toSvgY(t)" :x2="x0+4" :y2="toSvgY(t)" stroke="#b7c5d8" stroke-width="1"/>
              <text v-if="t!==0" :x="x0-10" :y="toSvgY(t)+4" font-size="11" fill="#8a97aa" text-anchor="end">{{ t }}</text>
            </g>

            <!-- reflection axis -->
            <g v-if="mode === 'reflect'">
              <line v-if="reflectAxis === 'x'" :x1="pad" :y1="y0" :x2="W-pad" :y2="y0" stroke="#f59e0b" stroke-width="2.5" opacity="0.8"/>
              <line v-else-if="reflectAxis === 'y'" :x1="x0" :y1="pad" :x2="x0" :y2="H-pad" stroke="#f59e0b" stroke-width="2.5" opacity="0.8"/>
              <line v-else :x1="toSvgX(-8)" :y1="toSvgY(-8)" :x2="toSvgX(8)" :y2="toSvgY(8)" stroke="#f59e0b" stroke-width="2.5" opacity="0.8"/>
              <text :x="axisLabelPos.x" :y="axisLabelPos.y" font-size="12" fill="#d97706" font-weight="600">{{ axisLabel }}</text>
            </g>

            <!-- rotation center -->
            <g v-if="mode === 'rotate'">
              <circle :cx="toSvgX(center.x)" :cy="toSvgY(center.y)" r="4" fill="#f59e0b"/>
              <text :x="toSvgX(center.x)+8" :y="toSvgY(center.y)-8" font-size="12" fill="#b45309">旋转中心 P({{ center.x }}, {{ center.y }})</text>
              <!-- rotation arc hint -->
              <path v-if="angle !== 0" :d="arcPath" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3" />
            </g>

            <!-- translation vectors -->
            <g v-if="mode === 'translate'">
              <g v-for="(p, i) in basePoints" :key="'tv'+i">
                <line :x1="toSvgX(p.x)" :y1="toSvgY(p.y)" :x2="toSvgX(p.x+dx)" :y2="toSvgY(p.y+dy)"
                  stroke="#a78bfa" stroke-width="1.2" stroke-dasharray="5 4" />
                <polygon :points="arrowHead(toSvgX(p.x), toSvgY(p.y), toSvgX(p.x+dx), toSvgY(p.y+dy))" fill="#a78bfa" />
              </g>
            </g>

            <!-- original triangle -->
            <polygon :points="polyPoints(basePoints)" fill="rgba(79,125,243,0.12)" stroke="#4f7df3" stroke-width="2.5" stroke-linejoin="round"/>
            <g v-for="(p, i) in basePoints" :key="'bp'+i">
              <circle :cx="toSvgX(p.x)" :cy="toSvgY(p.y)" r="4" fill="#4f7df3"/>
              <text :x="toSvgX(p.x)+8" :y="toSvgY(p.y)-8" font-size="12" fill="#3f6fe0" font-weight="600">{{ labels[i] }}({{ p.x }},{{ p.y }})</text>
            </g>

            <!-- transformed triangle -->
            <polygon :points="polyPoints(transformedPoints)" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2.5" stroke-linejoin="round"/>
            <g v-for="(p, i) in transformedPoints" :key="'tp'+i">
              <circle :cx="toSvgX(p.x)" :cy="toSvgY(p.y)" r="4" fill="#10b981"/>
              <text :x="toSvgX(p.x)+8" :y="toSvgY(p.y)+16" font-size="12" fill="#059669" font-weight="600">{{ labels[i] }}'({{ fmt(p.x) }},{{ fmt(p.y) }})</text>
            </g>

            <!-- connect corresponding points for reflection -->
            <g v-if="mode === 'reflect'">
              <g v-for="(p, i) in basePoints" :key="'rl'+i">
                <line :x1="toSvgX(p.x)" :y1="toSvgY(p.y)" :x2="toSvgX(transformedPoints[i].x)" :y2="toSvgY(transformedPoints[i].y)"
                  stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4" />
              </g>
            </g>
          </svg>
        </div>
        <div class="formula-bar">
          <span class="formula-label">变换说明：</span>
          <span class="formula-main small">{{ transformDescription }}</span>
        </div>
      </div>

      <div class="controls">
        <div class="card control-card">
          <h3 class="section-title"><span class="dot"></span>调节参数</h3>

          <template v-if="mode === 'translate'">
            <div class="control">
              <div class="control-head">
                <label>水平平移 dx</label>
                <span class="control-val">{{ dx }}</span>
              </div>
              <input type="range" min="-8" max="8" step="1" v-model.number="dx" />
              <div class="control-hint">向右为正，向左为负。</div>
            </div>
            <div class="control">
              <div class="control-head">
                <label>竖直平移 dy</label>
                <span class="control-val">{{ dy }}</span>
              </div>
              <input type="range" min="-8" max="8" step="1" v-model.number="dy" />
              <div class="control-hint">向上为正，向下为负。</div>
            </div>
          </template>

          <template v-if="mode === 'rotate'">
            <div class="control">
              <div class="control-head">
                <label>旋转角度</label>
                <span class="control-val">{{ angle }}°</span>
              </div>
              <input type="range" min="-180" max="180" step="5" v-model.number="angle" />
              <div class="control-hint">正数为逆时针旋转，负数为顺时针旋转。</div>
            </div>
            <div class="control">
              <div class="control-head">
                <label>旋转中心 Px</label>
                <span class="control-val">{{ center.x }}</span>
              </div>
              <input type="range" min="-5" max="5" step="1" v-model.number="center.x" />
            </div>
            <div class="control">
              <div class="control-head">
                <label>旋转中心 Py</label>
                <span class="control-val">{{ center.y }}</span>
              </div>
              <input type="range" min="-5" max="5" step="1" v-model.number="center.y" />
            </div>
          </template>

          <template v-if="mode === 'reflect'">
            <div class="control">
              <div class="control-head">
                <label>对称轴</label>
              </div>
              <div class="radio-group">
                <label class="radio"><input type="radio" value="x" v-model="reflectAxis" /> x 轴</label>
                <label class="radio"><input type="radio" value="y" v-model="reflectAxis" /> y 轴</label>
                <label class="radio"><input type="radio" value="y=x" v-model="reflectAxis" /> 直线 y = x</label>
              </div>
              <div class="control-hint">轴对称后，对应点连线被对称轴垂直平分。</div>
            </div>
          </template>

          <div class="presets">
            <span class="presets-label">重置：</span>
            <button class="btn sm" @click="reset">恢复默认</button>
          </div>
        </div>

        <div class="card control-card">
          <h3 class="section-title"><span class="dot" style="background:#10b981"></span>坐标对照</h3>
          <table class="coord-table">
            <thead>
              <tr><th>点</th><th>原坐标</th><th>变换后坐标</th></tr>
            </thead>
            <tbody>
              <tr v-for="(p, i) in basePoints" :key="'row'+i">
                <td class="pt-name">{{ labels[i] }} → {{ labels[i] }}'</td>
                <td>({{ p.x }}, {{ p.y }})</td>
                <td class="pt-new">({{ fmt(transformedPoints[i].x) }}, {{ fmt(transformedPoints[i].y) }})</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="card control-card insight">
          <h3 class="section-title"><span class="dot" style="background:#f59e0b"></span>观察要点</h3>
          <ul class="insight-list" v-if="mode==='translate'">
            <li>平移时，图形上每个点都沿同一方向移动相同的距离。</li>
            <li>坐标规律：<b>(x, y) → (x + dx, y + dy)</b>。</li>
            <li>平移不改变图形的形状、大小和方向，△ABC ≌ △A'B'C'。</li>
          </ul>
          <ul class="insight-list" v-else-if="mode==='rotate'">
            <li>旋转由<b>旋转中心</b>、<b>旋转方向</b>和<b>旋转角度</b>三个要素决定。</li>
            <li>对应点到旋转中心的距离相等，对应点与旋转中心连线的夹角等于旋转角。</li>
            <li>旋转不改变图形的形状和大小，△ABC ≌ △A'B'C'。</li>
          </ul>
          <ul class="insight-list" v-else>
            <li>轴对称后，对应点连线被对称轴<b>垂直平分</b>。</li>
            <li>关于 x 轴对称：<b>(x, y) → (x, -y)</b>；关于 y 轴：<b>(x, y) → (-x, y)</b>；关于 y=x：<b>(x, y) → (y, x)</b>。</li>
            <li>轴对称图形左右（或上下）互为镜像，但大小形状不变，△ABC ≌ △A'B'C'。</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ParameterAnimation from '../../components/ParameterAnimation.vue'

const W = 720
const H = 520
const pad = 40
const xMin = -10
const xMax = 10
const yMin = -10
const yMax = 10

const mode = ref('translate')
const dx = ref(3)
const dy = ref(2)
const angle = ref(90)
const translationParameters = [
  { label: '水平平移', state: dx, min: -8, max: 8, step: 1 },
  { label: '垂直平移', state: dy, min: -8, max: 8, step: 1 },
]
const rotationParameters = [{ label: '旋转角度', state: angle, min: -180, max: 180, step: 5 }]
const center = ref({ x: 0, y: 0 })
const reflectAxis = ref('x')

const basePoints = ref([
  { x: -5, y: 1 },
  { x: -2, y: 1 },
  { x: -4, y: 4 },
])
const labels = ['A', 'B', 'C']

const plotW = W - pad * 2
const plotH = H - pad * 2
const x0 = pad + ((0 - xMin) / (xMax - xMin)) * plotW
const y0 = pad + ((yMax - 0) / (yMax - yMin)) * plotH

function toSvgX(x) { return pad + ((x - xMin) / (xMax - xMin)) * plotW }
function toSvgY(y) { return pad + ((yMax - y) / (yMax - yMin)) * plotH }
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

const transformedPoints = computed(() => {
  return basePoints.value.map(p => transformPoint(p))
})

function transformPoint(p) {
  if (mode.value === 'translate') {
    return { x: p.x + dx.value, y: p.y + dy.value }
  }
  if (mode.value === 'rotate') {
    const rad = (angle.value * Math.PI) / 180
    const ox = p.x - center.value.x
    const oy = p.y - center.value.y
    return {
      x: center.value.x + ox * Math.cos(rad) - oy * Math.sin(rad),
      y: center.value.y + ox * Math.sin(rad) + oy * Math.cos(rad),
    }
  }
  // reflect
  if (reflectAxis.value === 'x') return { x: p.x, y: -p.y }
  if (reflectAxis.value === 'y') return { x: -p.x, y: p.y }
  // y = x
  return { x: p.y, y: p.x }
}

function polyPoints(pts) {
  return pts.map(p => `${toSvgX(p.x)},${toSvgY(p.y)}`).join(' ')
}

const transformDescription = computed(() => {
  if (mode.value === 'translate') return `平移：向${dx.value >= 0 ? '右' : '左'} ${Math.abs(dx.value)} 格，向${dy.value >= 0 ? '上' : '下'} ${Math.abs(dy.value)} 格  →  (x, y) → (x ${dx.value >= 0 ? '+ ' + dx.value : '- ' + Math.abs(dx.value)}, y ${dy.value >= 0 ? '+ ' + dy.value : '- ' + Math.abs(dy.value)})`
  if (mode.value === 'rotate') return `旋转：绕点 P(${center.value.x}, ${center.value.y}) ${angle.value >= 0 ? '逆时针' : '顺时针'}旋转 ${Math.abs(angle.value)}°`
  if (reflectAxis.value === 'x') return '轴对称：关于 x 轴对称  →  (x, y) → (x, -y)'
  if (reflectAxis.value === 'y') return '轴对称：关于 y 轴对称  →  (x, y) → (-x, y)'
  return '轴对称：关于直线 y = x 对称  →  (x, y) → (y, x)'
})

const axisLabel = computed(() => {
  if (reflectAxis.value === 'x') return '对称轴：x 轴'
  if (reflectAxis.value === 'y') return '对称轴：y 轴'
  return '对称轴：y = x'
})
const axisLabelPos = computed(() => {
  if (reflectAxis.value === 'x') return { x: W - pad - 90, y: y0 - 10 }
  if (reflectAxis.value === 'y') return { x: x0 + 8, y: pad + 18 }
  return { x: toSvgX(5.5), y: toSvgY(6.2) }
})

const arcPath = computed(() => {
  if (mode.value !== 'rotate' || angle.value === 0) return ''
  const r = 1.2
  const start = 0
  const end = (angle.value * Math.PI) / 180
  const x1 = center.value.x + r * Math.cos(start)
  const y1 = center.value.y + r * Math.sin(start)
  const x2 = center.value.x + r * Math.cos(end)
  const y2 = center.value.y + r * Math.sin(end)
  const large = Math.abs(angle.value) > 180 ? 1 : 0
  const sweep = angle.value > 0 ? 0 : 1
  return `M ${toSvgX(x1)} ${toSvgY(y1)} A ${r * plotW / (xMax - xMin)} ${r * plotH / (yMax - yMin)} 0 ${large} ${sweep} ${toSvgX(x2)} ${toSvgY(y2)}`
})

function arrowHead(x1, y1, x2, y2) {
  const dxv = x2 - x1
  const dyv = y2 - y1
  const len = Math.sqrt(dxv * dxv + dyv * dyv)
  if (len < 10) return ''
  const ux = dxv / len
  const uy = dyv / len
  const size = 7
  const bx = x2 - ux * size
  const by = y2 - uy * size
  const px = -uy * size * 0.5
  const py = ux * size * 0.5
  return `${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}`
}

function reset() {
  dx.value = 3
  dy.value = 2
  angle.value = 90
  center.value = { x: 0, y: 0 }
  reflectAxis.value = 'x'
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
.mode-tabs { display: flex; gap: 6px; }
.tab { padding: 6px 14px; border-radius: 8px; border: 1px solid var(--border); background: #fff; color: var(--muted); font-size: 13px; font-family: inherit; }
.tab.active { background: var(--primary-light); color: var(--primary); border-color: #c9d8fb; font-weight: 600; }
.svg-wrap { width: 100%; border: 1px solid #e8ecf2; border-radius: 10px; overflow: hidden; background: #fbfcfe; }
.plot { width: 100%; height: auto; display: block; }
.formula-bar { margin-top: 14px; padding: 12px 16px; background: #f6f8fc; border-radius: 10px; border: 1px solid #edf0f5; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.formula-label { font-size: 13px; color: var(--muted); font-weight: 600; white-space: nowrap; }
.formula-main { font-size: 18px; font-weight: 700; color: #2f5fd6; }
.formula-main.small { font-size: 14px; font-weight: 600; color: #3a5fa8; font-family: var(--font); line-height: 1.6; }
.controls { display: flex; flex-direction: column; gap: 16px; }
.control-card { padding: 20px; }
.control { margin-bottom: 18px; }
.control:last-of-type { margin-bottom: 14px; }
.control-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
.control-head label { font-size: 14px; font-weight: 700; color: var(--text); }
.control-val { font-size: 14px; font-weight: 700; color: var(--primary); font-family: var(--mono); background: #f3f6fb; padding: 2px 8px; border-radius: 6px; min-width: 48px; text-align: right; }
.control-hint { margin-top: 6px; font-size: 12px; color: #8593a6; line-height: 1.6; }
.presets { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding-top: 14px; border-top: 1px dashed var(--border); }
.presets-label { font-size: 12px; color: var(--muted); font-weight: 600; }
.radio-group { display: flex; gap: 16px; flex-wrap: wrap; }
.radio { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; color: var(--text); cursor: pointer; }
.radio input { accent-color: var(--primary); }
.coord-table { width: 100%; border-collapse: collapse; font-size: 13px; }
.coord-table th, .coord-table td { padding: 10px 8px; text-align: left; border-bottom: 1px solid #f0f3f7; }
.coord-table th { color: var(--muted); font-weight: 600; font-size: 12px; }
.coord-table td { color: var(--text); font-family: var(--mono); font-size: 12px; }
.pt-name { font-family: var(--font) !important; font-weight: 600; color: #4a5872 !important; }
.pt-new { color: #059669 !important; font-weight: 600; }
.insight { background: #fffcf5; border-color: #f5ead6; }
.insight-list { margin: 0; padding-left: 18px; color: #5f5a4a; font-size: 13px; line-height: 1.85; }
.insight-list li { margin-bottom: 6px; }
.insight-list li:last-child { margin-bottom: 0; }
.insight-list b { color: #3d3a30; }
@media (max-width: 1100px) { .layout { grid-template-columns: 1fr; } }
</style>
