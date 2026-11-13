<script setup lang="ts">
import { computed } from 'vue';

import type { Emits, Props } from './slider.types';

const props = withDefaults(defineProps<Props>(), {
  modelValue: 0,
  min: 0,
  max: 100,
  step: 1,
  disabled: false,
  showValue: true,
});
const emit = defineEmits<Emits>();

const value = computed(() => Math.min(props.max, Math.max(props.min, props.modelValue)));
const percent = computed(() =>
  props.max === props.min ? 0 : ((value.value - props.min) / (props.max - props.min)) * 100,
);

const onInput = (event: Event): void => {
  const next = Number((event.target as HTMLInputElement).value);
  emit('update:modelValue', next);
  emit('change', next);
};
</script>

<template>
  <div class="u-slider" :class="{ 'is-disabled': disabled }">
    <input
      :id="id"
      class="u-slider__input"
      type="range"
      :min="min"
      :max="max"
      :step="step"
      :value="value"
      :disabled="disabled"
      :style="{ '--u-slider-percent': `${percent}%` }"
      @input="onInput"
    />
    <output v-if="showValue" class="u-slider__value">{{ value }}</output>
  </div>
</template>

<style scoped>
.u-slider {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  width: 100%;
}

.u-slider.is-disabled {
  opacity: 0.5;
}

.u-slider__input {
  width: 100%;
  height: 4px;
  appearance: none;
  border-radius: var(--uilo-radius-full);

  --u-slider-progress: linear-gradient(
    to right,
    var(--uilo-color-action-primary) var(--u-slider-percent),
    var(--uilo-color-bg-accent) var(--u-slider-percent)
  );

  background-image: var(--u-slider-progress);
  cursor: pointer;
}

.u-slider__input::-webkit-slider-thumb {
  width: 16px;
  height: 16px;
  appearance: none;
  border: 2px solid var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-surface);
}

.u-slider__input:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.u-slider__value {
  min-width: 3ch;
  color: var(--uilo-color-text-secondary);
  font-variant-numeric: tabular-nums;
  text-align: right;
}
</style>
