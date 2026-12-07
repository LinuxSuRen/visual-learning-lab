<template>
  <div class="page">
    <div class="page-header"><span class="pill geography">地理 · 自然地理</span><h1>气候与海拔</h1><p class="page-desc">调节海拔、纬度和降水，观察气温、降水与可能气候带变化。</p></div>
    <ParameterAnimation :parameters="demoParameters" />
    <div class="layout">
      <div class="card viz">
        <svg viewBox="0 0 760 360" class="plot">
          <rect width="760" height="360" rx="12" fill="#fbfcfe"/>
          <path d="M80 260 L230 170 L330 210 L470 105 L680 260Z" :fill="terrainFill" stroke="#4d9f32" stroke-width="3"/>
          <path d="M470 105 L680 260 L80 260Z" :fill="snowFill" opacity=".7"/>
          <g v-for="n in rainDrops" :key="n" :transform="`translate(${90+n*60} ${120+(n%3)*20})`">
            <path d="M0 0 C-8 14 -8 22 0 22 C8 22 8 14 0 0Z" fill="#4f7df3" opacity=".75"/>
          </g>
          <text x="380" y="300" text-anchor="middle" fill="#315db6">{{ climateZone }}</text>
          <text x="380" y="70" text-anchor="middle" fill="#b45309">气温 {{ temperature.toFixed(1) }}℃ · 降水 {{ rainfall }} mm</text>
        </svg>
      </div>
      <div class="controls card control-card">
        <h3 class="section-title"><span class="dot green"></span>调节参数</h3>
        <div class="control">
          <div class="control-head"><label for="altitude">海拔</label><b>{{ altitude }} m</b></div>
          <input id="altitude" type="range" min="0" max="5000" step="100" v-model.number="altitude"/>
        </div>
        <div class="control">
          <div class="control-head"><label for="latitude">纬度绝对值</label><b>{{ latitude }}°</b></div>
          <input id="latitude" type="range" min="0" max="90" step="5" v-model.number="latitude"/>
        </div>
        <div class="control">
          <div class="control-head"><label for="rainfall">年降水量</label><b>{{ rainfall }} mm</b></div>
          <input id="rainfall" type="range" min="100" max="3000" step="100" v-model.number="rainfall"/>
        </div>
        <h3 class="section-title result"><span class="dot"></span>实时结果</h3>
        <div class="prop"><span>估算气温</span><b>{{ temperature.toFixed(1) }}℃</b></div>
        <div class="prop"><span>可能气候带</span><b>{{ climateZone }}</b></div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
import ParameterAnimation from '../../components/ParameterAnimation.vue'
const altitude = ref(1000), latitude = ref(30), rainfall = ref(800)
const demoParameters = [
  { label: '海拔', state: altitude, min: 0, max: 5000, step: 100 },
  { label: '纬度绝对值', state: latitude, min: 0, max: 90, step: 5 },
  { label: '年降水量', state: rainfall, min: 100, max: 3000, step: 100 },
]
const temperature = computed(() => 26 - latitude.value * .25 - altitude.value * .006)
const climateZone = computed(() => temperature.value > 20 ? (rainfall.value > 1500 ? '热带湿润气候' : '热带/亚热带气候') : temperature.value > 10 ? (rainfall.value > 1000 ? '温带湿润气候' : '温带/干旱气候') : '高寒或寒带气候')
const rainDrops = computed(() => Math.round(rainfall.value / 300))
const terrainFill = computed(() => temperature.value < 10 ? '#eef4ff' : temperature.value < 20 ? '#dbe8cf' : '#dcefae')
const snowFill = computed(() => temperature.value < 5 ? '#eef4ff' : 'rgba(238,244,255,.25)')
</script>
