<template>
  <div class="parameter-animation card">
    <div class="animation-title">
      <strong>参数自动演示</strong>
      <span>仅展示不同参数下的结果，并非真实时间模拟</span>
    </div>
    <div class="animation-controls">
      <label>演示参数
        <select v-model.number="selected" :disabled="playing">
          <option v-for="(parameter, index) in parameters" :key="parameter.label" :value="index">{{ parameter.label }}</option>
        </select>
      </label>
      <label>速度
        <select v-model.number="duration" :disabled="playing">
          <option :value="8000">慢</option>
          <option :value="5000">标准</option>
          <option :value="2500">快</option>
        </select>
      </label>
      <button type="button" class="btn sm" @click="playing ? pause() : start()">{{ playing ? '暂停演示' : '开始演示' }}</button>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { sweepValue } from './parameterSweep.js'

const props = defineProps({ parameters: { type: Array, required: true } })
const selected = ref(0)
const duration = ref(5000)
const playing = ref(false)
const active = computed(() => props.parameters[selected.value])
let frame = null
let startedAt = null
let startValue = 0
let lastValue = null

function pause() {
  playing.value = false
  if (frame !== null) cancelAnimationFrame(frame)
  frame = null
}
function tick(timestamp) {
  if (!playing.value) return
  if (startedAt === null) startedAt = timestamp
  const { state, min, max, step } = active.value
  lastValue = sweepValue(startValue, timestamp - startedAt, duration.value, min, max, step)
  state.value = lastValue
  frame = requestAnimationFrame(tick)
}
function start() {
  const { state, min, max } = active.value
  startValue = Math.min(max, Math.max(min, state.value))
  lastValue = state.value
  startedAt = null
  playing.value = true
  frame = requestAnimationFrame(tick)
}
function handleVisibility() {
  if (document.hidden) pause()
}
watch(() => active.value?.state.value, value => {
  if (playing.value && value !== lastValue) pause()
}, { flush: 'sync' })
watch(() => [active.value?.min, active.value?.max], pause)
watch(selected, pause)
watch(() => props.parameters.map(parameter => parameter.label).join('|'), () => {
  pause()
  if (selected.value >= props.parameters.length) selected.value = 0
})
onMounted(() => document.addEventListener('visibilitychange', handleVisibility))
onBeforeUnmount(() => {
  pause()
  document.removeEventListener('visibilitychange', handleVisibility)
})
</script>

<style scoped>
.parameter-animation { padding: 14px 18px; }
.animation-title { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 12px; }
.animation-title strong { font-size: 14px; }
.animation-title span { font-size: 12px; color: var(--muted); }
.animation-controls { display: flex; align-items: end; flex-wrap: wrap; gap: 12px; margin-top: 10px; }
.animation-controls label { display: flex; flex-direction: column; gap: 3px; font-size: 12px; color: var(--muted); }
.animation-controls select { min-width: 100px; padding: 5px 8px; border: 1px solid var(--border); border-radius: 7px; background: white; color: var(--text); font: inherit; }
</style>
