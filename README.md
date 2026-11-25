# USlider Slider

English | [简体中文](https://github.com/UiloOrg/kit-slider/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Select a value along a continuous range.

- Category：Form
- Since：0.1.0
- Repository：[UiloOrg/kit-slider](https://github.com/UiloOrg/kit-slider)

## Install

```bash
pnpm add @uilo/kit-slider
```

## Usage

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

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Disabled state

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
