<template>
  <div class="page">
    <div class="page-header"><span class="page-badge pill math">数学 · 初中几何</span><h1>圆与圆周角</h1><p class="page-desc">调节半径和圆周角，观察圆周长、扇形面积和圆周角位置变化。</p></div>
    <ParameterAnimation :parameters="demoParameters" />
    <div class="layout">
      <div class="card viz">
        <svg viewBox="0 0 760 360" class="plot" role="img" aria-label="圆与圆周角示意图">
          <rect width="760" height="360" rx="12" fill="#fbfcfe"/>
          <g transform="translate(380 180)">
            <circle cx="0" cy="0" :r="circleRadius" fill="#eef4ff" stroke="#4f7df3" stroke-width="3"/>
            <path :d="sectorPath" fill="#4f7df3" opacity=".12"/>
            <line x1="0" y1="0" :x2="circleRadius" y2="0" stroke="#f59e0b" stroke-width="2"/>
            <line x1="0" y1="0" :x2="pointX" :y2="pointY" stroke="#f59e0b" stroke-width="2"/>
            <line :x1="-circleRadius" y1="0" :x2="circleRadius" y2="0" stroke="#7c5cfc" stroke-width="2"/>
            <line :x1="-circleRadius" y1="0" :x2="pointX" :y2="pointY" stroke="#7c5cfc" stroke-width="2"/>
            <circle :cx="-circleRadius" cy="0" r="7" fill="#7c5cfc"/>
            <circle cx="0" cy="0" r="7" fill="#1f2a44"/>
            <circle :cx="circleRadius" cy="0" r="7" fill="#10b981"/>
            <circle :cx="pointX" :cy="pointY" r="7" fill="#10b981"/>
            <text :x="-circleRadius-15" y="-12" fill="#7c5cfc" font-size="14">A</text><text x="-12" y="-12" fill="#1f2a44" font-size="14">O</text>
            <text :x="circleRadius+10" y="5" fill="#10b981" font-size="14">B</text>
            <text :x="pointX + 12" :y="pointY + 5" fill="#10b981" font-size="14">C</text>
          </g>
        </svg>
      </div>
      <div class="controls card control-card">
        <h3 class="section-title"><span class="dot"></span>调节参数</h3>
        <RangeRow label="半径 r" v-model="radius" :min="3" :max="12" :step="1" unit="cm"/>
        <RangeRow label="圆周角 α" v-model="angle" :min="10" :max="85" :step="5" unit="°"/>
        <h3 class="section-title result"><span class="dot green"></span>实时结果</h3>
        <div class="prop"><span>圆周长</span><b>{{ circumference.toFixed(2) }} cm</b></div>
        <div class="prop"><span>扇形面积</span><b>{{ sectorArea.toFixed(2) }} cm²</b></div>
        <div class="prop"><span>圆周角</span><b>{{ angle }}°</b></div>
        <div class="prop"><span>对应圆心角</span><b>{{ 2 * angle }}°</b></div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
import RangeRow from '../../components/RangeRow.vue'
import ParameterAnimation from '../../components/ParameterAnimation.vue'
const radius = ref(8)
const angle = ref(60)
const demoParameters = [
  { label: '半径 r', state: radius, min: 3, max: 12, step: 1 },
  { label: '圆周角 α', state: angle, min: 10, max: 85, step: 5 },
]
const circleRadius = computed(() => radius.value * 10)
const pointX = computed(() => circleRadius.value * Math.cos(2 * angle.value * Math.PI / 180))
const pointY = computed(() => -circleRadius.value * Math.sin(2 * angle.value * Math.PI / 180))
const circumference = computed(() => 2 * Math.PI * radius.value)
const sectorArea = computed(() => Math.PI * radius.value * radius.value * 2 * angle.value / 360)
const sectorPath = computed(() => `M0 0 L${circleRadius.value} 0 A${circleRadius.value} ${circleRadius.value} 0 0 0 ${pointX.value} ${pointY.value} Z`)
</script>
