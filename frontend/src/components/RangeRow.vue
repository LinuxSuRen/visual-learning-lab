<template>
  <div class="control">
    <label class="control-head">
      <span>{{ label }}</span>
      <b>{{ modelValue }} {{ unit }}</b>
    </label>
    <input
      type="range"
      :aria-label="label"
      :value="modelValue"
      :min="min"
      :max="max"
      :step="step"
      @input="$emit('update:modelValue', Number($event.target.value))"
    />
  </div>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  modelValue: { type: Number, required: true },
  min: { type: Number, required: true },
  max: { type: Number, required: true },
  step: { type: Number, required: true },
  unit: { type: String, default: '' },
})

defineEmits(['update:modelValue'])
</script>
