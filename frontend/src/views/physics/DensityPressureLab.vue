<template>
  <div class="page"><div class="page-header"><span class="page-badge pill physics">物理 · 初中力学</span><h1>密度与压强</h1><p class="page-desc">调节质量、体积、受力面积和深度，观察密度、固体压强和液体压强。</p></div>
  <ParameterAnimation :parameters="demoParameters" />
  <div class="layout"><div class="card viz"><svg viewBox="0 0 760 360" class="plot"><rect width="760" height="360" rx="12" fill="#fbfcfe"/><rect x="110" y="70" width="260" :height="bodyHeight" rx="12" fill="#e9fbf4" stroke="#10b981" stroke-width="3"/><text x="240" y="56" text-anchor="middle" fill="#0d9a6a">密度 {{density.toFixed(2)}} g/cm³</text><rect x="120" y="290" :width="pressureWidth" height="18" rx="9" fill="#f59e0b"/><text x="240" y="334" text-anchor="middle" fill="#b45309">固体压强 {{solidPressure.toFixed(1)}} Pa</text><line x1="500" y1="300" x2="500" y2="80" stroke="#bcc8d8" stroke-width="3"/><line x1="500" y1="300" x2="500" :y2="300-depth*1.4" stroke="#4f7df3" stroke-width="12"/><text x="525" :y="300-depth*1.4" fill="#315db6">液体压强 {{liquidPressure.toFixed(1)}} Pa</text></svg></div>
  <div class="controls card control-card"><h3 class="section-title"><span class="dot"></span>调节参数</h3><RangeRow label="质量 m" v-model="mass" :min="10" :max="500" :step="10" unit="g"/><RangeRow label="体积 V" v-model="volume" :min="10" :max="300" :step="10" unit="cm³"/><RangeRow label="受力面积 S" v-model="area" :min="10" :max="200" :step="10" unit="cm²"/><RangeRow label="液体深度 h" v-model="depth" :min="5" :max="150" :step="5" unit="cm"/><h3 class="section-title result"><span class="dot green"></span>实时结果</h3><div class="prop"><span>密度</span><b>{{density.toFixed(2)}} g/cm³</b></div><div class="prop"><span>固体压强</span><b>{{solidPressure.toFixed(1)}} Pa</b></div><div class="prop"><span>液体压强</span><b>{{liquidPressure.toFixed(1)}} Pa</b></div></div></div></div>
</template>
<script setup>
import {computed,ref} from 'vue'
import RangeRow from '../../components/RangeRow.vue'
import ParameterAnimation from '../../components/ParameterAnimation.vue'
const mass=ref(200),volume=ref(100),area=ref(80),depth=ref(50)
const demoParameters = [
  { label: '质量', state: mass, min: 10, max: 500, step: 10 },
  { label: '体积', state: volume, min: 10, max: 300, step: 10 },
  { label: '受力面积', state: area, min: 10, max: 200, step: 10 },
  { label: '液体深度', state: depth, min: 5, max: 150, step: 5 },
]
const density=computed(()=>mass.value/volume.value)
const bodyHeight=computed(()=>220-Math.min(140,volume.value*.45))
const solidPressure=computed(()=>((mass.value/1000*9.8)/(area.value/10000)))
const liquidPressure=computed(()=>1000*9.8*depth.value/100)
const pressureWidth=computed(()=>30+area.value*.3)
</script>
