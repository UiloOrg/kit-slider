<script setup lang="ts">
import { ULabel } from '@uilo/kit-label';
import { ref } from 'vue';

import { USlider } from '@uilo/kit-slider';

const warmth = ref(50);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <ULabel id="warmth-label" text="色温" />
      <USlider
        v-model="warmth"
        required
        :show-value="false"
        :format-value="(value) => `${value} K`"
        aria-labelledby="warmth-label"
        aria-describedby="warmth-hint"
      />
      <p id="warmth-hint" class="demo-hint">使用左右方向键调整，Home 与 End 可到两端。</p>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
