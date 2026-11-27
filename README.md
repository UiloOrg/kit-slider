# USlider Slider

English | [简体中文](https://github.com/UiloOrg/kit-slider/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Select a value along a continuous range.

- Category：Form
- Since：0.1.0
- Repository：[UiloOrg/kit-slider](https://github.com/UiloOrg/kit-slider)
- Documentation：[uilo.dev/components/slider](https://uilo.dev/components/slider)

## Install

```bash
pnpm add @uilo/kit-slider
```

## Usage

```ts
import { USlider } from '@uilo/kit-slider';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USlider } from '@uilo/kit-slider';

const value = ref(40);
</script>

<template>
  <USlider v-model="value" />
</template>
```

### Disabled state

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USlider } from '@uilo/kit-slider';

const volume = ref(40);
const locked = ref(20);
</script>

<template>
  <div class="slider-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Range limit</h3>
      <USlider id="volume" v-model="volume" :min="0" :max="100" :step="5" :show-value="true" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <USlider v-model="locked" disabled :show-value="false" />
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
  flex: 1 1 100%;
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
```

## API

### Props

| Prop          | Type      | Default | Description                    |
| ------------- | --------- | ------- | ------------------------------ |
| `modelValue?` | `number`  | `—`     | Current value.                 |
| `min?`        | `number`  | `0`     | Minimum value.                 |
| `max?`        | `number`  | `100`   | Maximum value.                 |
| `step?`       | `number`  | `1`     | Step size.                     |
| `disabled?`   | `boolean` | `false` | Whether disabled.              |
| `showValue?`  | `boolean` | `true`  | Whether to show current value. |
| `id?`         | `string`  | `—`     | Native id.                     |

### Events

| Event               | Payload           | Description                  |
| ------------------- | ----------------- | ---------------------------- |
| `update:modelValue` | `[value: number]` | Emitted when value changes.  |
| `change`            | `[value: number]` | Emitted after value changes. |
