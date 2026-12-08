<template>
  <div class="page">
    <div class="page-header">
      <div>
        <div class="page-badge pill physics">物理 · 初中光学</div>
        <h1>凸透镜成像规律</h1>
        <p class="page-desc">
          拖动物体位置，观察像的位置、大小、正倒和虚实如何变化。掌握“一倍焦距分虚实，二倍焦距分大小”的核心规律。
        </p>
      </div>
    </div>

    <ParameterAnimation :parameters="demoParameters" />
    <div class="layout">
      <div class="viz card">
        <div class="viz-head">
          <div class="viz-title">成像光路图</div>
          <div class="legend">
            <span class="leg"><i class="sw" style="background:#4f7df3"></i>物体</span>
            <span class="leg"><i class="sw" style="background:#10b981"></i>实像</span>
            <span class="leg"><i class="sw dashed" style="border-color:#10b981"></i>虚像</span>
          </div>
        </div>
        <div class="svg-wrap">
          <svg :viewBox="`0 0 ${W} ${H}`" class="plot">
            <defs>
              <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#60a5fa" />
              </marker>
              <marker id="arrowOrange" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#f59e0b" />
              </marker>
            </defs>
            <rect x="0" y="0" :width="W" :height="H" fill="#fbfcfe" rx="10" />

            <!-- principal axis -->
            <line :x1="pad" :y1="cy" :x2="W-pad" :y2="cy" stroke="#b7c5d8" stroke-width="1.5" />
            <text :x="W-pad-10" :y="cy+18" font-size="12" fill="#8a97aa">主光轴</text>

            <!-- lens -->
            <line :x1="cx" :y1="cy-lensH" :x2="cx" :y2="cy+lensH" stroke="#5b8def" stroke-width="2" />
            <path :d="`M ${cx} ${cy-lensH} L ${cx-10} ${cy-lensH+18} L ${cx+10} ${cy-lensH+18} Z`" fill="#7aa2f7" />
            <path :d="`M ${cx} ${cy+lensH} L ${cx-10} ${cy+lensH-18} L ${cx+10} ${cy+lensH-18} Z`" fill="#7aa2f7" />
            <ellipse :cx="cx" :cy="cy" :rx="18" :ry="lensH" fill="rgba(96,165,250,0.08)" stroke="#5b8def" stroke-width="2" />
            <text :x="cx" :y="cy+lensH+22" font-size="12" fill="#4f7df3" text-anchor="middle" font-weight="600">凸透镜</text>
            <text :x="cx" :y="cy-lensH-10" font-size="12" fill="#7a8a9e" text-anchor="middle">O</text>

            <!-- focal points and 2F points -->
            <g v-for="p in marks" :key="p.label">
              <line :x1="p.x" :y1="cy-6" :x2="p.x" :y2="cy+6" stroke="#94a3b8" stroke-width="1.5"/>
              <circle :cx="p.x" :cy="cy" r="2.5" fill="#94a3b8"/>
              <text :x="p.x" :y="cy+22" font-size="12" fill="#6b7a90" text-anchor="middle">{{ p.label }}</text>
            </g>

            <!-- object -->
            <line :x1="objX" :y1="cy" :x2="objX" :y2="objTopY" stroke="#4f7df3" stroke-width="3" stroke-linecap="round"/>
            <polygon :points="arrowUp(objX, objTopY, '#4f7df3')" fill="#4f7df3"/>
            <text :x="objX" :y="objTopY - 12" font-size="12" fill="#3f6fe0" text-anchor="middle" font-weight="600">物体 AB</text>
            <circle :cx="objX" :cy="cy" r="3" fill="#4f7df3"/>
            <text :x="objX-10" :y="cy+16" font-size="11" fill="#6b7a90" text-anchor="middle">B</text>
            <text :x="objX-10" :y="objTopY+4" font-size="11" fill="#6b7a90" text-anchor="middle">A</text>

            <!-- rays -->
            <g v-if="showRays">
              <!-- Ray 1: parallel to axis then through F on other side -->
              <line :x1="objX" :y1="objTopY" :x2="cx" :y2="objTopY" stroke="#60a5fa" stroke-width="1.8" />
              <polygon :points="arrowOnLine(objX, objTopY, cx, objTopY, 0.55)" fill="#60a5fa"/>
              <template v-if="imageType !== 'none'">
                <line :x1="cx" :y1="objTopY" :x2="ray1End.x" :y2="ray1End.y" :stroke="imageType==='virtual' ? '#93c5fd' : '#60a5fa'" stroke-width="1.8" :stroke-dasharray="imageType==='virtual' ? '0' : '0'"/>
                <polygon v-if="imageType==='real'" :points="arrowOnLine(cx, objTopY, ray1End.x, ray1End.y, 0.6)" fill="#60a5fa"/>
                <!-- virtual extension backward -->
                <line v-if="imageType==='virtual'" :x1="cx" :y1="objTopY" :x2="virtualRay1Back.x" :y2="virtualRay1Back.y" stroke="#93c5fd" stroke-width="1.4" stroke-dasharray="6 4"/>
              </template>

              <!-- Ray 2: through optical center, straight -->
              <line :x1="objX" :y1="objTopY" :x2="ray2End.x" :y2="ray2End.y" stroke="#f59e0b" stroke-width="1.8"/>
              <polygon :points="arrowOnLine(objX, objTopY, ray2End.x, ray2End.y, 0.45)" fill="#f59e0b"/>
              <line v-if="imageType==='virtual'" :x1="cx" :y1="cy" :x2="virtualRay2Back.x" :y2="virtualRay2Back.y" stroke="#fcd34d" stroke-width="1.4" stroke-dasharray="6 4"/>

              <!-- Ray 3: through F on object side then parallel -->
              <template v-if="objDist > f">
                <line :x1="objX" :y1="objTopY" :x2="cx" :y2="ray3LensY" stroke="#a78bfa" stroke-width="1.5" />
                <polygon :points="arrowOnLine(objX, objTopY, cx, ray3LensY, 0.5)" fill="#a78bfa"/>
                <line :x1="cx" :y1="ray3LensY" :x2="ray3End.x" :y2="ray3End.y" stroke="#a78bfa" stroke-width="1.5"/>
                <polygon :points="arrowOnLine(cx, ray3LensY, ray3End.x, ray3End.y, 0.6)" fill="#a78bfa"/>
              </template>
              <template v-else-if="objDist < f && objDist > 0">
                <!-- ray directed as if coming from F on same side: draw line from objTop through lens point toward direction away from F -->
                <line :x1="objX" :y1="objTopY" :x2="cx" :y2="ray3LensYVirtual" stroke="#a78bfa" stroke-width="1.5"/>
                <line :x1="cx" :y1="ray3LensYVirtual" :x2="ray3EndVirtual.x" :y2="ray3EndVirtual.y" stroke="#a78bfa" stroke-width="1.5"/>
                <line :x1="cx" :y1="ray3LensYVirtual" :x2="virtualRay3Back.x" :y2="virtualRay3Back.y" stroke="#c4b5fd" stroke-width="1.4" stroke-dasharray="6 4"/>
              </template>
            </g>

            <!-- image -->
            <g v-if="imageType === 'real'">
              <line :x1="imgX" :y1="cy" :x2="imgX" :y2="imgTopY" stroke="#10b981" stroke-width="3" stroke-linecap="round"/>
              <polygon :points="arrowDown(imgX, imgTopY, '#10b981')" fill="#10b981"/>
              <text :x="imgX" :y="imgTopY + (imgTopY > cy ? 20 : -12)" font-size="12" fill="#059669" text-anchor="middle" font-weight="600">像 A'B'</text>
              <circle :cx="imgX" :cy="cy" r="3" fill="#10b981"/>
            </g>
            <g v-else-if="imageType === 'virtual'">
              <line :x1="imgX" :y1="cy" :x2="imgX" :y2="imgTopY" stroke="#10b981" stroke-width="2.5" stroke-dasharray="6 4" stroke-linecap="round"/>
              <polygon :points="arrowUp(imgX, imgTopY, '#10b981')" fill="#10b981" opacity="0.8"/>
              <text :x="imgX" :y="imgTopY - 12" font-size="12" fill="#059669" text-anchor="middle" font-weight="600">虚像 A'B'</text>
              <circle :cx="imgX" :cy="cy" r="3" fill="#10b981" opacity="0.8"/>
            </g>
            <g v-else-if="imageType === 'parallel'">
              <text :x="cx + 80" :y="cy - 60" font-size="14" fill="#d97706" font-weight="600">平行光，不成像</text>
            </g>

            <!-- distance labels -->
            <g>
              <line :x1="objX" :y1="H-30" :x2="cx" :y2="H-30" stroke="#c4cddd" stroke-width="1"/>
              <line :x1="objX" :y1="H-35" :x2="objX" :y2="H-25" stroke="#c4cddd" stroke-width="1"/>
              <line :x1="cx" :y1="H-35" :x2="cx" :y2="H-25" stroke="#c4cddd" stroke-width="1"/>
              <text :x="(objX+cx)/2" :y="H-36" font-size="11" fill="#7a8a9e" text-anchor="middle">物距 u = {{ objDist.toFixed(1) }} cm</text>
            </g>
            <g v-if="imageType === 'real'">
              <line :x1="cx" :y1="H-30" :x2="imgX" :y2="H-30" stroke="#c4cddd" stroke-width="1"/>
              <line :x1="imgX" :y1="H-35" :x2="imgX" :y2="H-25" stroke="#c4cddd" stroke-width="1"/>
              <text :x="(imgX+cx)/2" :y="H-36" font-size="11" fill="#7a8a9e" text-anchor="middle">像距 v = {{ imgDist.toFixed(1) }} cm</text>
            </g>
          </svg>
        </div>
        <div class="formula-bar">
          <span class="formula-label">成像结论：</span>
          <span class="formula-main small">{{ conclusion.text }} <MathFormula :formula="conclusion.formula" /></span>
        </div>
      </div>

      <div class="controls">
        <div class="card control-card">
          <h3 class="section-title"><span class="dot" style="background:#10b981"></span>调节参数</h3>

          <div class="control">
            <div class="control-head">
              <label>物距 u</label>
              <span class="control-val">{{ objDist.toFixed(1) }} cm</span>
            </div>
            <input type="range" min="2" max="36" step="0.5" v-model.number="objDist" />
            <div class="control-hint">物体到透镜光心的距离。试试拖到 f 以内、f 与 2f 之间、2f 以外。</div>
          </div>

          <div class="control">
            <div class="control-head">
              <label>焦距 f</label>
              <span class="control-val">{{ f.toFixed(1) }} cm</span>
            </div>
            <input type="range" min="5" max="12" step="0.5" v-model.number="f" />
            <div class="control-hint">凸透镜的焦距（由透镜本身决定）。</div>
          </div>

          <div class="control">
            <div class="control-head">
              <label>物体高度</label>
              <span class="control-val">{{ objH.toFixed(1) }} cm</span>
            </div>
            <input type="range" min="2" max="8" step="0.5" v-model.number="objH" />
          </div>

          <div class="control check">
            <label class="check-label"><input type="checkbox" v-model="showRays" /> 显示光路（3条特殊光线）</label>
          </div>

          <div class="presets">
            <span class="presets-label">典型位置：</span>
            <button class="btn sm" @click="objDist = f * 2.5">u &gt; 2f</button>
            <button class="btn sm" @click="objDist = f * 2">u = 2f</button>
            <button class="btn sm" @click="objDist = f * 1.5">f &lt; u &lt; 2f</button>
            <button class="btn sm" @click="objDist = f">u = f</button>
            <button class="btn sm" @click="objDist = f * 0.6">u &lt; f</button>
          </div>
        </div>

        <div class="card control-card">
          <h3 class="section-title"><span class="dot"></span>成像数据</h3>
          <div class="props">
            <div class="prop"><span class="prop-k">焦距 f</span><span class="prop-v">{{ f.toFixed(1) }} cm</span></div>
            <div class="prop"><span class="prop-k">物距 u</span><span class="prop-v">{{ objDist.toFixed(1) }} cm</span></div>
            <div class="prop"><span class="prop-k">像距 v</span><span class="prop-v">{{ imageType === 'real' ? imgDist.toFixed(1) + ' cm' : (imageType === 'virtual' ? imgDist.toFixed(1) + ' cm（同侧）' : '∞（不成像）') }}</span></div>
            <div class="prop"><span class="prop-k">像的性质</span><span class="prop-v highlight">{{ imageNature }}</span></div>
            <div class="prop"><span class="prop-k">像的大小</span><span class="prop-v">{{ magnificationText }}</span></div>
            <div class="prop"><span class="prop-k">应用举例</span><span class="prop-v">{{ application }}</span></div>
          </div>
        </div>

        <div class="card control-card insight">
          <h3 class="section-title"><span class="dot" style="background:#f59e0b"></span>规律口诀</h3>
          <ul class="insight-list">
            <li><b>一倍焦距分虚实</b>：u &lt; f 成虚像，u &gt; f 成实像，u = f 不成像。</li>
            <li><b>二倍焦距分大小</b>：u &gt; 2f 成缩小像，u = 2f 成等大像，f &lt; u &lt; 2f 成放大像。</li>
            <li>实像都是<b>倒立</b>的，虚像都是<b>正立</b>的。</li>
            <li>物体靠近透镜（u 减小，且 u&gt;f），实像远离透镜、像变大。</li>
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
const H = 480
const pad = 40
const cy = 210
const cx = 450
const lensH = 150
const scale = 10 // pixels per cm

const f = ref(8)
const objDist = ref(20)
const objH = ref(5)
const demoParameters = [
  { label: '物距', state: objDist, min: 2, max: 36, step: 0.5 },
  { label: '焦距', state: f, min: 5, max: 12, step: 0.5 },
  { label: '物高', state: objH, min: 2, max: 8, step: 0.5 },
]
const showRays = ref(true)

const objX = computed(() => cx - objDist.value * scale)
const objTopY = computed(() => cy - objH.value * scale)

const imgDist = computed(() => {
  const u = objDist.value
  const fv = f.value
  if (Math.abs(u - fv) < 0.05) return Infinity
  return (u * fv) / (u - fv) // lens formula: 1/f = 1/u + 1/v (real image side positive)
})

const imageType = computed(() => {
  const u = objDist.value
  const fv = f.value
  if (Math.abs(u - fv) < 0.2) return 'parallel'
  if (u > fv) return 'real'
  return 'virtual'
})

const imgX = computed(() => {
  if (imageType.value === 'real') return cx + imgDist.value * scale
  if (imageType.value === 'virtual') return cx - Math.abs(imgDist.value) * scale
  return cx + 400
})

const magnification = computed(() => {
  if (imageType.value === 'parallel') return Infinity
  return Math.abs(imgDist.value / objDist.value)
})

const imgTopY = computed(() => {
  if (imageType.value === 'real') {
    return cy + objH.value * magnification.value * scale // inverted
  }
  if (imageType.value === 'virtual') {
    return cy - objH.value * magnification.value * scale // upright
  }
  return cy
})

const marks = computed(() => {
  const fv = f.value * scale
  return [
    { label: "2F'", x: cx - 2 * fv },
    { label: "F'", x: cx - fv },
    { label: 'F', x: cx + fv },
    { label: '2F', x: cx + 2 * fv },
  ]
})

const imageNature = computed(() => {
  const u = objDist.value
  const fv = f.value
  if (Math.abs(u - fv) < 0.2) return '不成像（平行光）'
  if (u > 2 * fv) return '倒立、缩小的实像'
  if (Math.abs(u - 2 * fv) < 0.2) return '倒立、等大的实像'
  if (u > fv) return '倒立、放大的实像'
  return '正立、放大的虚像'
})

const magnificationText = computed(() => {
  if (imageType.value === 'parallel') return '—'
  const m = magnification.value
  if (Math.abs(m - 1) < 0.05) return '与物体等大'
  if (m < 1) return `缩小（${m.toFixed(2)} 倍）`
  return `放大（${m.toFixed(2)} 倍）`
})

const application = computed(() => {
  const u = objDist.value
  const fv = f.value
  if (Math.abs(u - fv) < 0.2) return '平行光源（探照灯原理相关）'
  if (u > 2 * fv) return '照相机'
  if (Math.abs(u - 2 * fv) < 0.2) return '测焦距实验'
  if (u > fv) return '投影仪 / 幻灯机'
  return '放大镜'
})

const conclusion = computed(() => {
  const u = objDist.value
  const fv = f.value
  if (Math.abs(u - fv) < 0.2) return { text: '物距等于焦距时，光线平行射出，不能成像。', formula: 'u=f' }
  if (u > 2 * fv) return { text: '成倒立、缩小的实像，应用：照相机。', formula: 'u>2f,\\quad f<v<2f' }
  if (Math.abs(u - 2 * fv) < 0.2) return { text: '成倒立、等大的实像。', formula: 'u=2f,\\quad v=2f' }
  if (u > fv) return { text: '成倒立、放大的实像，应用：投影仪。', formula: 'f<u<2f,\\quad v>2f' }
  return { text: '成正立、放大的虚像，像与物在透镜同侧，应用：放大镜。', formula: 'u<f' }
})

// Ray endpoints
const ray1End = computed(() => {
  // from (cx, objTopY) through (cx+f*scale, cy) to right edge
  if (imageType.value === 'real') return { x: imgX.value, y: imgTopY.value }
  // virtual: extend forward to right edge but image is on left
  const x2 = W - pad
  const fPointX = cx + f.value * scale
  const slope = (cy - objTopY.value) / (fPointX - cx)
  return { x: x2, y: objTopY.value + slope * (x2 - cx) }
})
const virtualRay1Back = computed(() => {
  // extend backward from lens point to virtual image
  return { x: imgX.value, y: imgTopY.value }
})

const ray2End = computed(() => {
  // straight line through (objX,objTopY) and (cx,cy)
  if (imageType.value === 'real') return { x: imgX.value, y: imgTopY.value }
  // for virtual, extend to right edge
  const slope = (cy - objTopY.value) / (cx - objX.value)
  const x2 = W - pad
  return { x: x2, y: objTopY.value + slope * (x2 - objX.value) }
})
const virtualRay2Back = computed(() => {
  return { x: imgX.value, y: imgTopY.value }
})

// Ray 3: through F' on object side (left) then emerges parallel
const ray3LensY = computed(() => {
  // line from (objX,objTopY) through (cx - f*scale, cy) hits lens at x=cx
  const fpx = cx - f.value * scale
  const slope = (cy - objTopY.value) / (fpx - objX.value)
  return objTopY.value + slope * (cx - objX.value)
})
const ray3End = computed(() => {
  return { x: imgX.value, y: ray3LensY.value }
})

const ray3LensYVirtual = computed(() => {
  // for u < f: ray goes from objTop toward lens as if aimed at F' on same side direction? 
  // Use the ray that passes through near focal point on image side? Better: ray through lens point such that it would come from F' (left focal point)
  // Draw line from (cx - f*scale, cy) to (objX,objTopY) and extend to lens
  const fpx = cx - f.value * scale
  const slope = (objTopY.value - cy) / (objX.value - fpx)
  return cy + slope * (cx - fpx)
})
const ray3EndVirtual = computed(() => {
  // emerges parallel to axis
  return { x: W - pad, y: ray3LensYVirtual.value }
})
const virtualRay3Back = computed(() => {
  return { x: imgX.value, y: imgTopY.value }
})

function arrowUp(x, tipY, color) {
  // small arrowhead pointing up at tipY
  const s = 7
  const dir = tipY < cy ? -1 : 1
  // if pointing up (tip is above base direction toward tip means y smaller)
  if (tipY < cy) {
    return `${x},${tipY} ${x - s * 0.6},${tipY + s} ${x + s * 0.6},${tipY + s}`
  }
  return `${x},${tipY} ${x - s * 0.6},${tipY - s} ${x + s * 0.6},${tipY - s}`
}
function arrowDown(x, tipY, color) {
  // arrow pointing down
  const s = 7
  return `${x},${tipY} ${x - s * 0.6},${tipY - s} ${x + s * 0.6},${tipY - s}`
}

function arrowOnLine(x1, y1, x2, y2, t) {
  const x = x1 + (x2 - x1) * t
  const y = y1 + (y2 - y1) * t
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const s = 7
  const p1 = `${x},${y}`
  const p2 = `${x - s * Math.cos(ang - 0.5)},${y - s * Math.sin(ang - 0.5)}`
  const p3 = `${x - s * Math.cos(ang + 0.5)},${y - s * Math.sin(ang + 0.5)}`
  return `${p1} ${p2} ${p3}`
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
.legend { display: flex; gap: 14px; flex-wrap: wrap; }
.leg { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: var(--muted); }
.sw { width: 14px; height: 4px; border-radius: 2px; display: inline-block; }
.sw.dashed { background: transparent !important; border-top: 2px dashed; height: 0; border-radius: 0; }
.svg-wrap { width: 100%; border: 1px solid #e8ecf2; border-radius: 10px; overflow: hidden; background: #fbfcfe; }
.plot { width: 100%; height: auto; display: block; }
.formula-bar { margin-top: 14px; padding: 12px 16px; background: #f0faf6; border-radius: 10px; border: 1px solid #d9efe6; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.formula-label { font-size: 13px; color: #4f7668; font-weight: 600; white-space: nowrap; }
.formula-main.small { font-size: 14px; font-weight: 600; color: #1f6a54; line-height: 1.6; }
.controls { display: flex; flex-direction: column; gap: 16px; }
.control-card { padding: 20px; }
.control { margin-bottom: 18px; }
.control:last-of-type { margin-bottom: 14px; }
.control-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
.control-head label { font-size: 14px; font-weight: 700; color: var(--text); }
.control-val { font-size: 14px; font-weight: 700; color: #0d9a6a; font-family: var(--mono); background: #f0faf6; padding: 2px 8px; border-radius: 6px; min-width: 60px; text-align: right; }
.control-hint { margin-top: 6px; font-size: 12px; color: #8593a6; line-height: 1.6; }
.check { margin-bottom: 14px; }
.check-label { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text); cursor: pointer; }
.check-label input { accent-color: var(--primary); width: 16px; height: 16px; }
.presets { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding-top: 14px; border-top: 1px dashed var(--border); }
.presets-label { font-size: 12px; color: var(--muted); font-weight: 600; }
.props { display: flex; flex-direction: column; gap: 0; }
.prop { display: flex; justify-content: space-between; gap: 16px; padding: 10px 0; border-bottom: 1px solid #f0f3f7; font-size: 13px; }
.prop:last-child { border-bottom: none; padding-bottom: 0; }
.prop:first-of-type { padding-top: 0; }
.prop-k { color: var(--muted); white-space: nowrap; }
.prop-v { color: var(--text); font-weight: 600; text-align: right; }
.prop-v.highlight { color: #0d8a60; }
.insight { background: #fffcf5; border-color: #f5ead6; }
.insight-list { margin: 0; padding-left: 18px; color: #5f5a4a; font-size: 13px; line-height: 1.85; }
.insight-list li { margin-bottom: 6px; }
.insight-list li:last-child { margin-bottom: 0; }
.insight-list b { color: #3d3a30; }
@media (max-width: 1100px) { .layout { grid-template-columns: 1fr; } }
</style>
