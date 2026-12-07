<template>
  <div class="page">
    <div class="page-header"><span class="page-badge pill math">数学 · 初中统计</span><h1>概率统计</h1><p class="page-desc">调节数据项，观察柱状图和集中趋势指标的实时变化。</p></div>
    <ParameterAnimation :parameters="demoParameters" />
    <div class="layout">
      <div class="card viz"><svg viewBox="0 0 760 360" class="plot"><rect width="760" height="360" rx="12" fill="#fbfcfe"/><line x1="70" y1="300" x2="690" y2="300" stroke="#bcc8d8" stroke-width="2"/><g v-for="(value,index) in values" :key="index"><rect :x="150+index*110" :y="300-value*18" width="70" :height="value*18" rx="8" fill="#4f7df3" opacity=".82"/><text :x="185+index*110" :y="290-value*18" text-anchor="middle" font-weight="700" fill="#1f2a44">{{value}}</text></g></svg></div>
      <div class="controls card control-card">
        <h3 class="section-title"><span class="dot"></span>调节数据</h3>
        <RangeRow v-for="(value,index) in values" :key="index" :label="`数据 ${index+1}`" :model-value="value" :min="1" :max="12" :step="1" @update:model-value="values[index]=$event"/>
        <h3 class="section-title result"><span class="dot green"></span>实时结果</h3>
        <div class="prop"><span>平均数</span><b>{{mean.toFixed(2)}}</b></div><div class="prop"><span>中位数</span><b>{{median.toFixed(2)}}</b></div><div class="prop"><span>众数</span><b>{{modeValue}}</b></div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed, ref, toRef } from 'vue'
import RangeRow from '../../components/RangeRow.vue'
import ParameterAnimation from '../../components/ParameterAnimation.vue'
const values = ref([3,7,5,9,6])
const demoParameters = values.value.map((_, index) => ({ label: `数据 ${index + 1}`, state: toRef(values.value, index), min: 1, max: 12, step: 1 }))
const sorted = computed(()=>[...values.value].sort((a,b)=>a-b))
const mean = computed(()=>values.value.reduce((sum,v)=>sum+v,0)/values.value.length)
const median = computed(()=>{const m=Math.floor(sorted.value.length/2);return sorted.value.length%2?sorted.value[m]: (sorted.value[m-1]+sorted.value[m])/2})
const modeValue = computed(()=>{const counts={};values.value.forEach(v=>counts[v]=(counts[v]||0)+1);const max=Math.max(...Object.values(counts));const modes=Object.keys(counts).filter(k=>counts[k]===max).map(Number);return modes.length===values.value.length?'无唯一众数':modes.join('、')})
</script>
