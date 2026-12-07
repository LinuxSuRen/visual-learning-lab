<template>
  <div class="page">
    <div class="page-header">
      <span class="pill physics">物理 · 光学</span>
      <h1>望远镜原理</h1>
      <p class="page-desc">以开普勒式折射望远镜为例，观察远处物体的光线经过物镜和目镜后的变化。</p>
    </div>

    <ParameterAnimation :parameters="demoParameters" />
    <div class="layout">
      <div class="card viz">
        <div class="viz-heading">
          <strong>正常调节光路</strong>
          <span>远处一点发出的平行光 → 物镜成实像 → 目镜出射平行光</span>
        </div>
        <svg viewBox="0 0 900 440" class="plot" role="img" aria-label="开普勒式望远镜光路图">
          <defs>
            <marker id="telescope-ray-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 Z" fill="#f59e0b"/>
            </marker>
            <marker id="telescope-image-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 Z" fill="#10b981"/>
            </marker>
          </defs>
          <rect width="900" height="440" rx="10" fill="#fbfcfe"/>
          <line x1="30" :y1="axisY" x2="870" :y2="axisY" stroke="#b7c5d8" stroke-width="1.5"/>
          <text x="845" :y="axisY + 18" font-size="12" fill="#7a8a9e" text-anchor="end">主光轴</text>

          <g v-for="(ray, index) in rays" :key="index">
            <line x1="35" :y1="axisY + ray.incomingY" :x2="objectiveX" :y2="axisY + ray.height" stroke="#f59e0b" stroke-width="2"/>
            <line :x1="objectiveX" :y1="axisY + ray.height" :x2="eyepieceX" :y2="axisY + ray.eyepieceY" stroke="#f59e0b" stroke-width="2"/>
            <line :x1="eyepieceX" :y1="axisY + ray.eyepieceY" x2="855" :y2="axisY + ray.outgoingY" stroke="#f59e0b" stroke-width="2" marker-end="url(#telescope-ray-arrow)"/>
          </g>

          <ellipse :cx="objectiveX" :cy="axisY" rx="12" ry="90" fill="rgba(79,125,243,.1)" stroke="#4f7df3" stroke-width="2.5"/>
          <ellipse :cx="eyepieceX" :cy="axisY" rx="9" :ry="eyepieceRadius" fill="rgba(124,92,252,.1)" stroke="#7c5cfc" stroke-width="2.5"/>
          <text :x="objectiveX" y="95" text-anchor="middle" fill="#315db6" font-size="15" font-weight="700">物镜</text>
          <text :x="eyepieceX" y="95" text-anchor="middle" fill="#6d4bd0" font-size="15" font-weight="700">目镜</text>
          <line :x1="focusX" y1="110" :x2="focusX" y2="310" stroke="#10b981" stroke-width="1" stroke-dasharray="5 5"/>
          <circle :cx="focusX" :cy="axisY + focalHeight" r="4" fill="#10b981"/>
          <line v-if="angle > 0" :x1="focusX" :y1="axisY" :x2="focusX" :y2="axisY + focalHeight" stroke="#10b981" stroke-width="3" marker-end="url(#telescope-image-arrow)"/>
          <text :x="focusX" y="330" text-anchor="middle" fill="#0d9a6a" font-size="13">共同焦平面 · 中间实像</text>

          <line :x1="objectiveX" y1="365" :x2="eyepieceX" y2="365" stroke="#9aa9bd" stroke-width="1.5"/>
          <line :x1="objectiveX" y1="359" :x2="objectiveX" y2="371" stroke="#9aa9bd" stroke-width="1.5"/>
          <line :x1="eyepieceX" y1="359" :x2="eyepieceX" y2="371" stroke="#9aa9bd" stroke-width="1.5"/>
          <text :x="(objectiveX + eyepieceX) / 2" y="390" text-anchor="middle" fill="#6b7a90" font-size="13">镜间距 = f物 + f目 = {{ objective + eyepiece }} cm</text>
          <text x="35" y="45" fill="#b45309" font-size="13">远处一点的入射光</text>
          <text x="720" y="45" fill="#b45309" font-size="13">出射平行光 →</text>
        </svg>
        <p class="note">图中一组光线来自远处物体的同一点。绿色箭头表示该点与光轴上物点构成的中间实像；零视角时二者重合。</p>
      </div>

      <div class="controls">
        <div class="card control-card">
          <h3 class="section-title"><span class="dot"></span>调节参数</h3>
          <RangeRow label="物镜焦距 f物" v-model="objective" :min="40" :max="80" :step="5" unit="cm" />
          <RangeRow label="目镜焦距 f目" v-model="eyepiece" :min="10" :max="25" :step="1" unit="cm" />
          <RangeRow label="入射光与光轴夹角" v-model="angle" :min="0" :max="2" :step="0.1" unit="°" />
        </div>

        <div class="card control-card">
          <h3 class="section-title"><span class="dot green"></span>成像结果</h3>
          <div class="prop"><span>镜间距</span><b>{{ objective + eyepiece }} cm</b></div>
          <div class="prop"><span>角放大率（近轴）</span><b>−{{ magnification.toFixed(2) }} 倍</b></div>
          <div class="prop"><span>中间像</span><b>倒立实像，在共同焦平面</b></div>
          <div class="prop"><span>最终像</span><b>倒立虚像，位于无穷远</b></div>
        </div>

        <div class="card control-card insight">
          <h3 class="section-title"><span class="dot" style="background:#f59e0b"></span>观察要点</h3>
          <ul>
            <li>物镜汇聚来自远处同一点的近似平行光，在焦平面形成实像。</li>
            <li>目镜的前焦平面与物镜焦平面重合，出射光平行，适合眼睛放松观察。</li>
            <li>小角度下，角放大率约为 <b>M = −f物 / f目</b>；负号表示像倒立。</li>
            <li>采用理想薄透镜、近轴光线模型，未考虑像差、光阑或有限物距。</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import ParameterAnimation from '../../components/ParameterAnimation.vue'
import RangeRow from '../../components/RangeRow.vue'
import { traceTelescopeRay } from './telescope.js'

const objective = ref(60)
const eyepiece = ref(15)
const angle = ref(1)
const demoParameters = [
  { label: '物镜焦距', state: objective, min: 40, max: 80, step: 5 },
  { label: '目镜焦距', state: eyepiece, min: 10, max: 25, step: 1 },
  { label: '入射角', state: angle, min: 0, max: 2, step: 0.1 },
]

const axisY = 210
const objectiveX = 180
const eyepieceX = 580
const scale = computed(() => (eyepieceX - objectiveX) / (objective.value + eyepiece.value))
const focusX = computed(() => objectiveX + objective.value * scale.value)
const magnification = computed(() => objective.value / eyepiece.value)
const rays = computed(() => [-65, 0, 65].map(height => {
  const ray = traceTelescopeRay(objective.value, eyepiece.value, angle.value, height / scale.value)
  return {
    height,
    incomingY: height - ray.incomingSlope * (objectiveX - 35),
    eyepieceY: ray.eyepieceHeight * scale.value,
    outgoingY: ray.eyepieceHeight * scale.value + ray.outgoingSlope * (855 - eyepieceX),
    focalHeight: ray.focalHeight * scale.value,
  }
}))
const focalHeight = computed(() => rays.value[0].focalHeight)
const eyepieceRadius = computed(() => Math.max(55, ...rays.value.map(ray => Math.abs(ray.eyepieceY) + 10)))
</script>

<style scoped>
.controls { gap: 16px; }
.viz-heading { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin-bottom: 14px; }
.viz-heading span, .note { color: var(--muted); font-size: 13px; }
.note { margin: 12px 0 0; line-height: 1.7; }
.insight { background: #fffcf5; border-color: #f5ead6; }
.insight ul { margin: 0; padding-left: 18px; color: #5f5a4a; font-size: 13px; line-height: 1.85; }
.insight li + li { margin-top: 6px; }
</style>
