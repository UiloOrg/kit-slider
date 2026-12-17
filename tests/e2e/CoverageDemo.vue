<script setup lang="ts">
import { ref } from 'vue';

import { USlider } from '@uilo/kit-slider';

const value = ref(30);
const slider = ref<InstanceType<typeof USlider> | null>(null);

const focusSlider = (): void => {
  slider.value?.focus();
};

const blurSlider = (): void => {
  slider.value?.blur();
};
</script>

<template>
  <div id="slider-coverage">
    <USlider id="coverage-slider" ref="slider" v-model="value" aria-label="覆盖滑块" />
    <button id="slider-focus" type="button" @click="focusSlider">聚焦滑块</button>
    <button id="slider-blur" type="button" @click="blurSlider">滑块失焦</button>
  </div>
</template>
