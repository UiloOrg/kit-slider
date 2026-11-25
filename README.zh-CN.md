# USlider 滑块

[English](https://github.com/UiloOrg/kit-slider/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

在连续区间内选择数值。

- 分类：表单
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-slider](https://github.com/UiloOrg/kit-slider)

## 安装

```bash
pnpm add @uilo/kit-slider
```

## 使用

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

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：禁用状态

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
