# USlider 滑块

[English](https://github.com/UiloOrg/kit-slider/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

在连续区间内选择数值。

- 分类：表单
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-slider](https://github.com/UiloOrg/kit-slider)
- 文档：[uilo.dev/zh-CN/components/slider](https://uilo.dev/zh-CN/components/slider)

## 安装

```bash
pnpm add @uilo/kit-slider
```

## 使用

```ts
import { USlider } from '@uilo/kit-slider';
```

## 示例

### 基础用法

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

### 禁用状态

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
      <h3 class="demo-item__title">范围限制</h3>
      <USlider id="volume" v-model="volume" :min="0" :max="100" :step="5" :show-value="true" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用状态</h3>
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

### 属性

| 属性          | 类型      | 默认值  | 说明             |
| ------------- | --------- | ------- | ---------------- |
| `modelValue?` | `number`  | `—`     | 当前值。         |
| `min?`        | `number`  | `0`     | 最小值。         |
| `max?`        | `number`  | `100`   | 最大值。         |
| `step?`       | `number`  | `1`     | 步长。           |
| `disabled?`   | `boolean` | `false` | 是否禁用。       |
| `showValue?`  | `boolean` | `true`  | 是否显示当前值。 |
| `id?`         | `string`  | `—`     | 原生 id。        |

### 事件

| 事件                | 参数              | 说明           |
| ------------------- | ----------------- | -------------- |
| `update:modelValue` | `[value: number]` | 值变化。       |
| `change`            | `[value: number]` | 值变化后触发。 |
