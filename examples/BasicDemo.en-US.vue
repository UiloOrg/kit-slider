<script setup lang="ts">
import { ref } from 'vue';

import { USlider } from '@uilo/kit-slider';

const value = ref(40);
</script>

<template>
  <USlider v-model="value" />
</template>
