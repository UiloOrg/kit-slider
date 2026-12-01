<script setup lang="ts">
import { ref } from 'vue';

import { USlider, type SliderValue } from '@uilo/kit-slider';

const price = ref<SliderValue>([25, 75]);
const percent = ref<SliderValue>([20, 80]);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Price range</h3>
      <USlider
        id="price"
        v-model="price"
        range
        name="price"
        :min="0"
        :max="100"
        :step="5"
        :format-value="(value) => `¥${value}`"
        range-start-label="Minimum price"
        range-end-label="Maximum price"
        aria-describedby="price-hint"
      />
      <p id="price-hint" class="demo-hint">Drag either thumb to adjust the price range.</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Percentage</h3>
      <USlider
        v-model="percent"
        :format-value="(value) => `${value}%`"
        range-start-label="Minimum percentage"
        range-end-label="Maximum percentage"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
