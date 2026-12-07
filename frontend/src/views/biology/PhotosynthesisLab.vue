<template>
  <div class="page">
    <div class="page-header"><span class="pill biology">生物 · 初中光合作用</span><h1>光合作用速率</h1><p class="page-desc">调节光照、二氧化碳和温度，观察光合速率及限制因素变化。</p></div>
    <ParameterAnimation :parameters="demoParameters" />
    <div class="layout">
      <div class="card viz"><svg viewBox="0 0 760 360" class="plot"><rect width="760" height="360" rx="12" fill="#fbfcfe"/><circle cx="150" cy="130" :r="30+light*.25" fill="#fff4ce" stroke="#f59e0b" stroke-width="3"/><line x1="220" y1="130" x2="600" y2="130" stroke="#10b981" stroke-width="10" stroke-linecap="round"/><g v-for="n in 6" :key="n"><circle :cx="240+n*55" cy="130" r="18" fill="#dff4d7" stroke="#4d9f32" stroke-width="2"/></g><text x="380" y="210" text-anchor="middle" fill="#315db6" font-size="18">光合速率 {{ rate.toFixed(1) }}%</text></svg></div>
      <div class="controls card control-card">
        <h3 class="section-title"><span class="dot green"></span>调节参数</h3>
        <RangeRow label="光照强度" v-model="light" :min="0" :max="100" :step="5" unit="%"/>
        <RangeRow label="CO₂ 浓度" v-model="co2" :min="200" :max="1200" :step="50" unit="ppm"/>
        <RangeRow label="温度" v-model="temperature" :min="5" :max="45" :step="1" unit="℃"/>
        <h3 class="section-title result"><span class="dot"></span>实时结果</h3><div class="prop"><span>光合速率</span><b>{{ rate.toFixed(1) }}%</b></div><div class="prop"><span>主要限制因素</span><b>{{ limitingFactor }}</b></div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
import RangeRow from '../../components/RangeRow.vue'
import ParameterAnimation from '../../components/ParameterAnimation.vue'
const light = ref(70), co2 = ref(800), temperature = ref(25)
const demoParameters = [
  { label: '光照强度', state: light, min: 0, max: 100, step: 5 },
  { label: 'CO₂ 浓度', state: co2, min: 200, max: 1200, step: 50 },
  { label: '温度', state: temperature, min: 5, max: 45, step: 1 },
]
const temperatureFactor = computed(() => Math.max(0, 1 - Math.abs(temperature.value - 25) / 25))
const rate = computed(() => Math.min(light.value, co2.value / 12, temperatureFactor.value * 100))
const limitingFactor = computed(() => light.value <= co2.value / 12 && light.value <= temperatureFactor.value * 100 ? '光照' : co2.value / 12 <= temperatureFactor.value * 100 ? 'CO₂' : '温度')
</script>
