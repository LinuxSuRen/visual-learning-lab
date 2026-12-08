<template>
  <span class="math-formula" :class="{ 'math-display': displayMode }" v-html="html"></span>
</template>

<script setup>
import { computed } from 'vue'
import { renderMath } from './renderMath.js'

const props = defineProps({
  formula: { type: String, required: true },
  displayMode: { type: Boolean, default: false },
})

const html = computed(() => renderMath(props.formula, props.displayMode))
</script>

<style scoped>
.math-formula { display: inline-block; max-width: 100%; vertical-align: middle; }
.math-display { display: block; width: 100%; text-align: center; }
.math-formula :deep(.katex-display) { overflow-x: auto; overflow-y: hidden; margin: 0.2em 0; }
.math-formula :deep(.katex-error) { color: #b91c1c; }
</style>
