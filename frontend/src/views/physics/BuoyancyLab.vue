<template>
  <div class="page"><div class="page-header"><span class="page-badge pill physics">物理 · 初中浮力</span><h1>浮力与阿基米德原理</h1><p class="page-desc">调节物体体积和密度，比较浮力、重力与浮沉状态。</p></div>
  <ParameterAnimation :parameters="demoParameters" />
  <div class="layout"><div class="card viz"><svg viewBox="0 0 760 360" class="plot"><rect width="760" height="360" rx="12" fill="#fbfcfe"/><rect x="80" y="110" width="600" height="210" rx="12" fill="#edf7ff" stroke="#9fb2c9" stroke-width="2"/><rect :x="380-blockSize/2" :y="blockY" :width="blockSize" :height="blockSize" rx="10" fill="#f59e0b" opacity=".78"/><line x1="380" :y1="blockY" x2="380" y2="45" stroke="#10b981" stroke-width="3"/><text x="392" y="58" fill="#0d9a6a">浮力 {{buoyancy.toFixed(2)}} N</text><text x="392" :y="blockY+blockSize-10" fill="#713f12">重力 {{gravity.toFixed(2)}} N</text></svg></div>
  <div class="controls card control-card"><h3 class="section-title"><span class="dot"></span>调节参数</h3><RangeRow label="物体体积 V" v-model="volume" :min="10" :max="100" :step="5" unit="cm³"/><RangeRow label="物体密度" v-model="objectDensity" :min=".2" :max="2" :step=".1" unit="g/cm³"/><h3 class="section-title result"><span class="dot green"></span>实时结果</h3><div class="prop"><span>浮力</span><b>{{buoyancy.toFixed(2)}} N</b></div><div class="prop"><span>重力</span><b>{{gravity.toFixed(2)}} N</b></div><div class="prop"><span>状态</span><b>{{state}}</b></div></div></div></div>
</template>
<script setup>
import {computed,ref} from 'vue'
import RangeRow from '../../components/RangeRow.vue'
import ParameterAnimation from '../../components/ParameterAnimation.vue'
const volume=ref(50),objectDensity=ref(.8)
const demoParameters = [
  { label: '物体体积', state: volume, min: 10, max: 100, step: 5 },
  { label: '物体密度', state: objectDensity, min: 0.2, max: 2, step: 0.1 },
]
const buoyancy=computed(()=>0.0098*volume.value)
const gravity=computed(()=>objectDensity.value*volume.value*0.0098)
const blockSize=computed(()=>50+volume.value*.25)
const blockY=computed(()=>objectDensity.value<1?145:235)
const state=computed(()=>objectDensity.value<1?'漂浮趋势':objectDensity.value>1?'下沉趋势':'悬浮趋势')
</script>
