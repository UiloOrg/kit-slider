<script setup lang="ts">
import { ref } from 'vue';

import { USlider } from '@uilo/kit-slider';

const volume = ref(40);
const locked = ref(20);
const small = ref(30);
const medium = ref(50);
const large = ref(70);
const invalid = ref(30);
</script>

<template>
  <div class="slider-features">
    <section class="demo-item">
      <h3 class="demo-item__title">范围与步长</h3>
      <USlider
        id="volume-feature"
        v-model="volume"
        :min="0"
        :max="100"
        :step="5"
        :show-value="true"
        aria-label="音量"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">尺寸</h3>
      <USlider v-model="small" size="sm" aria-label="小尺寸" />
      <USlider v-model="medium" size="md" aria-label="默认尺寸" />
      <USlider v-model="large" size="lg" aria-label="大尺寸" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">错误与禁用</h3>
      <USlider v-model="invalid" invalid aria-label="错误示例" />
      <USlider v-model="locked" disabled :show-value="false" aria-label="禁用示例" />
    </section>
  </div>
</template>

<style scoped>
.slider-features {
  display: grid;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
