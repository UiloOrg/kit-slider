# USlider Slider

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Select a value along a continuous range.

- Category：Form
- Since：0.1.0
- Docs：[slider](../../../docs/en/components/slider.md)

## Install

```bash
pnpm add @uilo/kit-slider
```

Import styles：

```ts
import '@uilo/kit-slider/style.css';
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

## Examples

- `BasicDemo.en-US.vue`: Basic usage
