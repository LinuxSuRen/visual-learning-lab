<template>
  <div class="page">
    <div class="page-header">
      <div>
        <div class="page-badge pill math">数学 · 初中几何</div>
        <h1>勾股定理</h1>
        <p class="page-desc">
          拖动直角三角形的两条直角边，观察三边平方关系：<MathFormula formula="a^2+b^2=c^2" />。通过面积可视化与赵爽弦图，直观看到“两个小正方形面积之和 = 大正方形面积”。
        </p>
      </div>
    </div>

    <ParameterAnimation :parameters="demoParameters" />
    <div class="layout">
      <div class="viz card">
        <div class="viz-head">
          <div class="viz-title">图形演示</div>
          <div class="mode-tabs">
            <button class="tab" :class="{ active: viewMode === 'squares' }" @click="viewMode='squares'">正方形面积</button>
            <button class="tab" :class="{ active: viewMode === 'triangle' }" @click="viewMode='triangle'">三角形关系</button>
            <button class="tab" :class="{ active: viewMode === 'zhaoshuang' }" @click="viewMode='zhaoshuang'">赵爽弦图</button>
          </div>
        </div>
        <div class="svg-wrap">
          <svg :viewBox="`0 0 ${W} ${H}`" class="plot">
            <rect x="0" y="0" :width="W" :height="H" fill="#fbfcfe" rx="10"/>

            <g v-if="viewMode === 'squares'" :transform="squaresTransform">
              <!-- triangle -->
              <polygon :points="triPoints" fill="rgba(79,125,243,0.12)" stroke="#4f7df3" stroke-width="2.5" stroke-linejoin="round"/>

              <!-- square on a -->
              <polygon :points="squareA" fill="rgba(79,125,243,0.15)" stroke="#4f7df3" stroke-width="2"/>
              <text :x="sqALabel.x" :y="sqALabel.y" font-size="14" fill="#3f6fe0" text-anchor="middle" font-weight="700">a²={{ fmt(a*a) }}</text>

              <!-- square on b -->
              <polygon :points="squareB" fill="rgba(16,185,129,0.15)" stroke="#10b981" stroke-width="2"/>
              <text :x="sqBLabel.x" :y="sqBLabel.y" font-size="14" fill="#059669" text-anchor="middle" font-weight="700">b²={{ fmt(b*b) }}</text>

              <!-- square on c -->
              <polygon :points="squareC" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="2"/>
              <text :x="sqCLabel.x" :y="sqCLabel.y" font-size="14" fill="#b45309" text-anchor="middle" font-weight="700">c²={{ fmt(cLen*cLen) }}</text>

              <!-- labels on triangle sides -->
              <text :x="aMid.x" :y="aMid.y + 20" font-size="14" fill="#3f6fe0" text-anchor="middle" font-weight="700">a={{ a }}</text>
              <text :x="bMid.x - 18" :y="bMid.y" font-size="14" fill="#059669" text-anchor="middle" font-weight="700">b={{ b }}</text>
              <text :x="cMid.x + 14" :y="cMid.y - 8" font-size="14" fill="#d97706" text-anchor="middle" font-weight="700">c{{ isIntegerC ? '=' : '≈' }}{{ fmt(cLen) }}</text>

              <!-- right angle mark -->
              <polyline :points="rightAngleMark" fill="none" stroke="#64748b" stroke-width="1.5"/>

              <!-- vertices labels -->
              <text :x="pO.x+8" :y="pO.y+18" font-size="12" fill="#6b7a90">C</text>
              <text :x="pA.x-16" :y="pA.y+6" font-size="12" fill="#6b7a90">A</text>
              <text :x="pB.x+8" :y="pB.y-6" font-size="12" fill="#6b7a90">B</text>
            </g>

            <g v-else-if="viewMode === 'triangle'" :transform="`translate(${W/2 - 100}, ${H/2 + 100})`">
              <polygon :points="`0,0 ${-a*scaleBig},0 0,${-b*scaleBig}`" fill="rgba(79,125,243,0.1)" stroke="#4f7df3" stroke-width="2.5"/>
              <polyline :points="rightAngleMarkBig" fill="none" stroke="#64748b" stroke-width="1.5"/>
              <text :x="-a*scaleBig/2" :y="24" font-size="15" fill="#3f6fe0" text-anchor="middle" font-weight="700">a = {{ a }}</text>
              <text :x="14" :y="-b*scaleBig/2" font-size="15" fill="#059669" text-anchor="start" font-weight="700">b = {{ b }}</text>
              <text :x="-a*scaleBig/2 - 10" :y="-b*scaleBig/2 - 10" font-size="15" fill="#d97706" text-anchor="middle" font-weight="700">c {{ isIntegerC ? '=' : '≈' }} {{ fmt(cLen) }}</text>

              <line :x1="-a*scaleBig" y1="40" x2="0" y2="40" stroke="#c4cddd" stroke-width="1"/>
              <line :x1="-a*scaleBig" y1="35" :x2="-a*scaleBig" y2="45" stroke="#c4cddd" stroke-width="1"/>
              <line x1="0" y1="35" x2="0" y2="45" stroke="#c4cddd" stroke-width="1"/>
              <text :x="-a*scaleBig/2" y="56" font-size="12" fill="#7a8a9e" text-anchor="middle">直角边 a</text>

              <line x1="36" :y1="-b*scaleBig" x2="36" y2="0" stroke="#c4cddd" stroke-width="1"/>
              <line x1="31" :y1="-b*scaleBig" x2="41" :y2="-b*scaleBig" stroke="#c4cddd" stroke-width="1"/>
              <line x1="31" y1="0" x2="41" y2="0" stroke="#c4cddd" stroke-width="1"/>
              <text x="50" :y="-b*scaleBig/2+4" font-size="12" fill="#7a8a9e">直角边 b</text>

              <g transform="translate(180, -180)">
                <rect x="0" y="0" width="240" height="120" rx="12" fill="white" stroke="#e3e8f2"/>
                <text x="20" y="28" font-size="13" fill="#6b7a90">勾股定理</text>
                <text x="20" y="56" font-size="20" fill="#2f5fd6" font-weight="700" font-family="Times New Roman, serif">a² + b² = c²</text>
                <text x="20" y="84" font-size="13" fill="#5f6f86">{{ a }}² + {{ b }}² = {{ fmt(a*a) }} + {{ fmt(b*b) }} = {{ fmt(a*a+b*b) }}</text>
                <text x="20" y="104" font-size="13" fill="#059669" font-weight="600">c = √{{ fmt(a*a+b*b) }} {{ isIntegerC ? '=' : '≈' }} {{ fmt(cLen) }}</text>
              </g>
            </g>

            <!-- Zhao Shuang diagram -->
            <g v-else :transform="`translate(${zsOffset.x}, ${zsOffset.y})`">
              <!-- outer square (a+b) x (a+b) -->
              <rect :x="0" :y="0" :width="outer*zs" :height="outer*zs" fill="#f8fbff" stroke="#94a3b8" stroke-width="2"/>
              <!-- four congruent right triangles -->
              <polygon :points="zsTri1" fill="rgba(79,125,243,0.18)" stroke="#4f7df3" stroke-width="2"/>
              <polygon :points="zsTri2" fill="rgba(79,125,243,0.12)" stroke="#4f7df3" stroke-width="2"/>
              <polygon :points="zsTri3" fill="rgba(79,125,243,0.18)" stroke="#4f7df3" stroke-width="2"/>
              <polygon :points="zsTri4" fill="rgba(79,125,243,0.12)" stroke="#4f7df3" stroke-width="2"/>
              <!-- inner tilted square c^2 -->
              <polygon :points="zsInner" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="2.5"/>

              <!-- labels a,b,c on first triangle -->
              <text :x="a*zs/2" :y="outer*zs + 20" font-size="13" fill="#3f6fe0" text-anchor="middle" font-weight="700">a</text>
              <text :x="-16" :y="outer*zs - b*zs/2 + 4" font-size="13" fill="#059669" text-anchor="middle" font-weight="700">b</text>
              <text :x="a*zs/2 - 6" :y="outer*zs - b*zs/2 - 6" font-size="13" fill="#d97706" text-anchor="middle" font-weight="700">c</text>

              <!-- other labels -->
              <text :x="b*zs + a*zs/2" :y="-10" font-size="13" fill="#3f6fe0" text-anchor="middle" font-weight="700">a</text>
              <text :x="outer*zs + 14" :y="b*zs/2 + 4" font-size="13" fill="#059669" text-anchor="middle" font-weight="700">b</text>

              <!-- inner square label -->
              <text :x="outer*zs/2" :y="outer*zs/2 + 5" font-size="16" fill="#b45309" text-anchor="middle" font-weight="800">c²</text>

              <!-- annotations -->
              <g :transform="`translate(${outer*zs + 28}, 20)`">
                <rect x="0" y="0" width="250" height="150" rx="12" fill="white" stroke="#e3e8f2"/>
                <text x="14" y="24" font-size="13" fill="#6b7a90" font-weight="600">赵爽弦图（面积法）</text>
                <text x="14" y="48" font-size="12" fill="#5f6f86">大正方形边长 = a + b</text>
                <text x="14" y="68" font-size="12" fill="#5f6f86">大正方形面积 = (a+b)² = {{ fmt((a+b)*(a+b)) }}</text>
                <text x="14" y="90" font-size="12" fill="#5f6f86">4个直角三角形面积 = 4 × ab/2 = {{ fmt(2*a*b) }}</text>
                <text x="14" y="112" font-size="12" fill="#5f6f86">中间小正方形面积 = c² = {{ fmt(cLen*cLen) }}</text>
                <text x="14" y="136" font-size="12" fill="#059669" font-weight="700">∴ c² = (a+b)² - 2ab = a² + b²</text>
              </g>
            </g>
          </svg>
        </div>
        <div class="formula-bar">
          <span class="formula-label">验证：</span>
          <MathFormula class="formula-main small" :formula="validationFormula" />
        </div>
      </div>

      <div class="controls">
        <div class="card control-card">
          <h3 class="section-title"><span class="dot"></span>调节直角边</h3>
          <div class="control">
            <div class="control-head">
              <label>a <span class="control-name">（直角边）</span></label>
              <span class="control-val">{{ a }}</span>
            </div>
            <input type="range" min="3" max="15" step="1" v-model.number="a" />
          </div>
          <div class="control">
            <div class="control-head">
              <label>b <span class="control-name">（直角边）</span></label>
              <span class="control-val">{{ b }}</span>
            </div>
            <input type="range" min="3" max="15" step="1" v-model.number="b" />
          </div>

          <div class="presets">
            <span class="presets-label">经典勾股数：</span>
            <button class="btn sm" @click="set(3,4)">3,4,5</button>
            <button class="btn sm" @click="set(5,12)">5,12,13</button>
            <button class="btn sm" @click="set(6,8)">6,8,10</button>
            <button class="btn sm" @click="set(8,15)">8,15,17</button>
          </div>
        </div>

        <div class="card control-card">
          <h3 class="section-title"><span class="dot" style="background:#10b981"></span>计算结果</h3>
          <div class="props">
            <div class="prop"><span class="prop-k">直角边 a</span><span class="prop-v">{{ a }}</span></div>
            <div class="prop"><span class="prop-k">直角边 b</span><span class="prop-v">{{ b }}</span></div>
            <div class="prop"><span class="prop-k">斜边 c</span><span class="prop-v highlight"><MathFormula :formula="hypotenuseFormula" /></span></div>
            <div class="prop"><span class="prop-k"><MathFormula formula="a^2" /></span><span class="prop-v">{{ fmt(a*a) }}</span></div>
            <div class="prop"><span class="prop-k"><MathFormula formula="b^2" /></span><span class="prop-v">{{ fmt(b*b) }}</span></div>
            <div class="prop"><span class="prop-k"><MathFormula formula="a^2+b^2" /></span><span class="prop-v">{{ fmt(a*a + b*b) }}</span></div>
            <div class="prop"><span class="prop-k">是否整数斜边</span><span class="prop-v">{{ isIntegerC ? '是（勾股数）' : '否（无理数）' }}</span></div>
          </div>
        </div>

        <div class="card control-card insight">
          <h3 class="section-title"><span class="dot" style="background:#f59e0b"></span>观察要点</h3>
          <ul class="insight-list">
            <li>勾股定理只适用于<b>直角三角形</b>。</li>
            <li>赵爽弦图用“面积守恒”证明：大正方形面积 = 4 个直角三角形面积 + 中间小正方形面积。</li>
            <li>代数上：<MathFormula formula="(a+b)^2=4\cdot\frac{ab}{2}+c^2" />，化简得到 <MathFormula formula="a^2+b^2=c^2" />。</li>
            <li>满足 a²+b²=c² 的三个正整数称为<b>勾股数</b>，如 (3,4,5)、(5,12,13)。</li>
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
import { proofDiagram } from './pythagorean.js'

const W = 760
const H = 560
const scale = 18
const viewMode = ref('zhaoshuang')
const a = ref(3)
const b = ref(4)
const scaleBig = computed(() => Math.min(22, (W / 2 - 125) / a.value, (H / 2 + 40) / b.value))
const demoParameters = [
  { label: '直角边 a', state: a, min: 3, max: 15, step: 1 },
  { label: '直角边 b', state: b, min: 3, max: 15, step: 1 },
]

const cLen = computed(() => Math.sqrt(a.value * a.value + b.value * b.value))
const isIntegerC = computed(() => Math.abs(cLen.value - Math.round(cLen.value)) < 1e-9)
const hypotenuseFormula = computed(() => `c = \\sqrt{a^2+b^2} ${isIntegerC.value ? '=' : '\\approx'} ${fmt(cLen.value)}`)
const validationFormula = computed(() => {
  if (viewMode.value === 'zhaoshuang') {
    return `c^2=(a+b)^2-2ab=${fmt((a.value + b.value) ** 2)}-${fmt(2 * a.value * b.value)}=${fmt(a.value ** 2 + b.value ** 2)};\\quad a^2+b^2=${fmt(a.value ** 2)}+${fmt(b.value ** 2)}=${fmt(a.value ** 2 + b.value ** 2)}`
  }
  return `a^2+b^2=${a.value}^2+${b.value}^2=${fmt(a.value ** 2)}+${fmt(b.value ** 2)}=${fmt(a.value ** 2 + b.value ** 2)}=c^2;\\quad c ${isIntegerC.value ? '=' : '\\approx'} ${fmt(cLen.value)}`
})
const squaresTransform = computed(() => {
  const width = (a.value + 2 * b.value) * scale
  const height = (2 * a.value + b.value) * scale
  const factor = Math.min(1, (W - 80) / width, (H - 80) / height)
  const x = (W + a.value * scale * factor) / 2
  const y = (H + b.value * scale * factor) / 2
  return `translate(${x}, ${y}) scale(${factor})`
})

function fmt(n) {
  const r = Math.round(n * 1000) / 1000
  if (Math.abs(r - Math.round(r)) < 1e-9) return String(Math.round(r))
  return r.toFixed(3).replace(/\.?0+$/, '')
}

// triangle points in local coords (origin at right angle)
const pO = computed(() => ({ x: 0, y: 0 }))
const pA = computed(() => ({ x: -a.value * scale, y: 0 })) // along -x
const pB = computed(() => ({ x: 0, y: -b.value * scale })) // along -y (up)

const triPoints = computed(() => `${pO.value.x},${pO.value.y} ${pA.value.x},${pA.value.y} ${pB.value.x},${pB.value.y}`)

// square on a: from pA to pO, outward is downward (+y)
const squareA = computed(() => {
  const x1 = pA.value.x, y1 = pA.value.y
  const x2 = pO.value.x, y2 = pO.value.y
  const s = a.value * scale
  return `${x1},${y1} ${x2},${y2} ${x2},${y2 + s} ${x1},${y1 + s}`
})
const sqALabel = computed(() => ({ x: -a.value * scale / 2, y: a.value * scale * 0.6 }))

// square on b: from pO to pB, outward is to the right (+x)
const squareB = computed(() => {
  const s = b.value * scale
  return `0,0 0,${-s} ${s},${-s} ${s},0`
})
const sqBLabel = computed(() => ({ x: b.value * scale * 0.5, y: -b.value * scale * 0.5 + 5 }))

// square on c (hypotenuse pB -> pA)
const squareC = computed(() => {
  const ax = pA.value.x, ay = pA.value.y
  const bx = pB.value.x, by = pB.value.y
  const vx = ax - bx
  const vy = ay - by
  const n1 = { x: -vy, y: vx }
  const n2 = { x: vy, y: -vx }
  const mx = (ax + bx) / 2
  const my = (ay + by) / 2
  const dot1 = (mx + n1.x) * mx + (my + n1.y) * my
  const dot2 = (mx + n2.x) * mx + (my + n2.y) * my
  const n = dot1 >= dot2 ? n1 : n2
  const p3 = { x: ax + n.x, y: ay + n.y }
  const p4 = { x: bx + n.x, y: by + n.y }
  return `${bx},${by} ${ax},${ay} ${p3.x},${p3.y} ${p4.x},${p4.y}`
})
const sqCLabel = computed(() => {
  const ax = pA.value.x, ay = pA.value.y
  const bx = pB.value.x, by = pB.value.y
  const vx = ax - bx
  const vy = ay - by
  const n1 = { x: -vy, y: vx }
  const n2 = { x: vy, y: -vx }
  const mx = (ax + bx) / 2
  const my = (ay + by) / 2
  const dot1 = (mx + n1.x) * mx + (my + n1.y) * my
  const dot2 = (mx + n2.x) * mx + (my + n2.y) * my
  const n = dot1 >= dot2 ? n1 : n2
  return { x: mx + n.x * 0.5, y: my + n.y * 0.5 + 5 }
})

const aMid = computed(() => ({ x: -a.value * scale / 2, y: 0 }))
const bMid = computed(() => ({ x: 0, y: -b.value * scale / 2 }))
const cMid = computed(() => ({ x: -a.value * scale / 2, y: -b.value * scale / 2 }))

const rightAngleMark = computed(() => {
  const s = 12
  return `${-s},0 ${-s},${-s} 0,${-s}`
})
const rightAngleMarkBig = computed(() => {
  const s = 14
  return `${-s},0 ${-s},${-s} 0,${-s}`
})

// Zhao Shuang
const zs = computed(() => {
  const outer = a.value + b.value
  return Math.min(26, 320 / outer)
})
const outer = computed(() => a.value + b.value)
const zsOffset = computed(() => {
  const size = outer.value * zs.value
  return { x: Math.max(40, (W - size - 300) / 2), y: Math.max(30, (H - size) / 2) }
})
const proof = computed(() => proofDiagram(a.value, b.value, zs.value))
const points = vertices => vertices.map(point => point.join(',')).join(' ')
const zsTri1 = computed(() => points(proof.value.triangles[0]))
const zsTri2 = computed(() => points(proof.value.triangles[1]))
const zsTri3 = computed(() => points(proof.value.triangles[2]))
const zsTri4 = computed(() => points(proof.value.triangles[3]))
const zsInner = computed(() => points(proof.value.inner))

function set(aa, bb) { a.value = aa; b.value = bb }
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
.formula-main.small { font-size: 14px; font-weight: 600; color: #3a5fa8; line-height: 1.6; font-family: var(--mono); }
.controls { display: flex; flex-direction: column; gap: 16px; }
.control-card { padding: 20px; }
.control { margin-bottom: 18px; }
.control:last-of-type { margin-bottom: 14px; }
.control-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
.control-head label { font-size: 15px; font-weight: 700; color: var(--text); font-family: "Times New Roman", Georgia, serif; font-style: italic; }
.control-name { font-style: normal; font-weight: 500; color: var(--muted); font-size: 12px; font-family: var(--font); margin-left: 4px; }
.control-val { font-size: 14px; font-weight: 700; color: var(--primary); font-family: var(--mono); background: #f3f6fb; padding: 2px 8px; border-radius: 6px; min-width: 44px; text-align: right; }
.presets { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding-top: 14px; border-top: 1px dashed var(--border); }
.presets-label { font-size: 12px; color: var(--muted); font-weight: 600; }
.props { display: flex; flex-direction: column; }
.prop { display: flex; justify-content: space-between; gap: 16px; padding: 10px 0; border-bottom: 1px solid #f0f3f7; font-size: 13px; }
.prop:last-child { border-bottom: none; padding-bottom: 0; }
.prop:first-of-type { padding-top: 0; }
.prop-k { color: var(--muted); white-space: nowrap; }
.prop-v { color: var(--text); font-weight: 600; text-align: right; }
.prop-v.highlight { color: #c47a00; }
.insight { background: #fffcf5; border-color: #f5ead6; }
.insight-list { margin: 0; padding-left: 18px; color: #5f5a4a; font-size: 13px; line-height: 1.85; }
.insight-list li { margin-bottom: 6px; }
.insight-list li:last-child { margin-bottom: 0; }
.insight-list b { color: #3d3a30; }
@media (max-width: 1100px) { .layout { grid-template-columns: 1fr; } }
</style>
