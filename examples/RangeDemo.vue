<script setup lang="ts">
import { ref } from 'vue';

import { USlider, type SliderValue } from '@uilo/kit-slider';

const price = ref<SliderValue>([25, 75]);
const percent = ref<SliderValue>([20, 80]);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">价格区间</h3>
      <USlider
        id="price"
        v-model="price"
        range
        name="price"
        :min="0"
        :max="100"
        :step="5"
        :format-value="(value) => `¥${value}`"
        range-start-label="最低价格"
        range-end-label="最高价格"
        aria-describedby="price-hint"
      />
      <p id="price-hint" class="demo-hint">拖动任一滑块调整价格区间。</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">百分比</h3>
      <USlider
        v-model="percent"
        :format-value="(value) => `${value}%`"
        range-start-label="最低百分比"
        range-end-label="最高百分比"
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
