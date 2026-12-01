<script setup lang="ts">
import { ref } from 'vue';

import { USlider } from '@uilo/kit-slider';

const warmth = ref(50);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <span id="warmth-label" class="demo-label">Color temperature</span>
      <USlider
        v-model="warmth"
        required
        :show-value="false"
        :format-value="(value) => `${value} K`"
        aria-labelledby="warmth-label"
        aria-describedby="warmth-hint"
      />
      <p id="warmth-hint" class="demo-hint">
        Use arrow keys to adjust; Home and End jump to either end.
      </p>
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

.demo-label {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
