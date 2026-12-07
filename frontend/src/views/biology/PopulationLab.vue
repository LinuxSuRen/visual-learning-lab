<template>
  <div class="page">
    <div class="page-header"><span class="pill biology">生物 · 初中生态</span><h1>种群增长</h1><p class="page-desc">调节出生率、环境容纳量和时间，观察种群数量趋近上限的变化。</p></div>
    <ParameterAnimation :parameters="demoParameters" />
    <div class="layout">
      <div class="card viz"><svg viewBox="0 0 760 360" class="plot"><rect width="760" height="360" rx="12" fill="#fbfcfe"/><line x1="70" y1="300" x2="690" y2="300" stroke="#bcc8d8"/><line x1="70" y1="300" x2="70" y2="50" stroke="#bcc8d8"/><path :d="curve" fill="none" stroke="#4d9f32" stroke-width="4"/><circle :cx="70 + time * 20.66" :cy="300 - population / capacity * 240" r="6" fill="#f59e0b"/><line x1="70" :y1="capacityY" x2="690" :y2="capacityY" stroke="#f59e0b" stroke-dasharray="7 5"/><text x="585" :y="capacityY-8" fill="#b45309">环境容纳量 {{ capacity }}</text></svg></div>
      <div class="controls card control-card">
        <h3 class="section-title"><span class="dot green"></span>调节参数</h3>
        <RangeRow label="出生率 r" v-model="growth" :min=".05" :max=".8" :step=".05"/>
        <RangeRow label="环境容纳量 K" v-model="capacity" :min="100" :max="1000" :step="50"/>
        <RangeRow label="时间 t" v-model="time" :min="0" :max="30" :step="1" unit="年"/>
        <h3 class="section-title result"><span class="dot"></span>实时结果</h3><div class="prop"><span>预测数量</span><b>{{ population }} 个体</b></div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
import RangeRow from '../../components/RangeRow.vue'
import ParameterAnimation from '../../components/ParameterAnimation.vue'
const growth = ref(.25), capacity = ref(600), time = ref(12), initial = 50
const demoParameters = [
  { label: '时间', state: time, min: 0, max: 30, step: 1 },
  { label: '增长率', state: growth, min: 0.05, max: 0.8, step: 0.05 },
  { label: '环境容纳量', state: capacity, min: 100, max: 1000, step: 50 },
]
const population = computed(() => Math.round(capacity.value / (1 + ((capacity.value - initial) / initial) * Math.exp(-growth.value * time.value))))
const curve = computed(() => {
  let d = ''
  for (let t = 0; t <= 30; t++) {
    const n = capacity.value / (1 + ((capacity.value - initial) / initial) * Math.exp(-growth.value * t))
    const x = 70 + t * 20.66
    const y = 300 - n / capacity.value * 240
    d += (t ? ' L' : 'M') + x + ' ' + y
  }
  return d
})
const capacityY = computed(() => 60)
</script>
