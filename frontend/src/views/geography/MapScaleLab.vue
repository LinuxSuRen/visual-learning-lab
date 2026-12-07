<template>
  <div class="page">
    <div class="page-header"><span class="pill geography">地理 · 地图与比例尺</span><h1>地图比例尺</h1><p class="page-desc">调节比例尺分母和地图距离，将图上距离换算为实际距离。</p></div>
    <ParameterAnimation :parameters="demoParameters" />
    <div class="layout">
      <div class="card viz"><svg viewBox="0 0 760 360" class="plot"><rect width="760" height="360" rx="12" fill="#fbfcfe"/><g v-for="n in 9" :key="n"><line :x1="80+n*65" y1="110" :x2="80+n*65" y2="250" stroke="#dbe5f1"/></g><line x1="160" y1="180" :x2="160+mapCm*20" y2="180" stroke="#4f7df3" stroke-width="5"/><circle cx="160" cy="180" r="7" fill="#f59e0b"/><circle :cx="160+mapCm*20" cy="180" r="7" fill="#f59e0b"/><text x="380" y="300" text-anchor="middle" fill="#315db6">实际距离 {{ realKm.toFixed(2) }} km</text></svg></div>
      <div class="controls card control-card"><h3 class="section-title"><span class="dot green"></span>调节参数</h3><RangeRow label="比例尺分母" v-model="scale" :min="5000" :max="500000" :step="5000"/><RangeRow label="图上距离" v-model="mapCm" :min="1" :max="15" :step=".5" unit="cm"/><h3 class="section-title result"><span class="dot"></span>实时结果</h3><div class="prop"><span>比例尺</span><b>1 : {{ scale }}</b></div><div class="prop"><span>实际距离</span><b>{{ realKm.toFixed(2) }} km</b></div></div>
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
import RangeRow from '../../components/RangeRow.vue'
import ParameterAnimation from '../../components/ParameterAnimation.vue'
const scale = ref(100000), mapCm = ref(6)
const demoParameters = [
  { label: '比例尺分母', state: scale, min: 5000, max: 500000, step: 5000 },
  { label: '图上距离', state: mapCm, min: 1, max: 15, step: 0.5 },
]
const realKm = computed(() => scale.value * mapCm.value / 100 / 1000)
</script>
