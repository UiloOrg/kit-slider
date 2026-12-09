<script lang="ts">
/**
 * 滑块值。
 * @en Slider value.
 */
export type SliderValue = number | [number, number];

/** 滑块属性。 */
export interface Props {
  /**
   * 当前值；范围模式为 [起始, 结束]。
   * @en Current value; [start, end] in range mode.
   */
  modelValue?: SliderValue;
  /**
   * 是否启用双滑块范围选择；传入数组时自动启用。
   * @default false
   * @en Enable dual-thumb range selection; enabled automatically when the model is an array.
   */
  range?: boolean;
  /**
   * 最小值。
   * @default 0
   */
  min?: number;
  /**
   * 最大值。
   * @default 100
   */
  max?: number;
  /**
   * 步长。
   * @default 1
   */
  step?: number;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否显示当前值。
   * @default true
   */
  showValue?: boolean;
  /**
   * 尺寸。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 值的显示与 aria-valuetext 格式化函数。
   * @en Format the visible value and aria-valuetext.
   */
  formatValue?: (value: number) => string;
  /** 原生 id。 */
  id?: string;
  /**
   * 表单字段名。
   * @en Form field name.
   */
  name?: string;
  /**
   * 无可见标签时的可访问名称。
   * @en Accessible name when no visible label is available.
   */
  ariaLabel?: string;
  /**
   * 关联可见标签的 id。
   * @en Id of the visible label.
   */
  ariaLabelledby?: string;
  /**
   * 关联提示文本的 id。
   * @en Id of the hint text.
   */
  ariaDescribedby?: string;
  /**
   * 是否必填（ARIA）。
   * @default false
   * @en Whether required (ARIA).
   */
  required?: boolean;
  /**
   * 错误态。
   * @default false
   * @en Invalid state.
   */
  invalid?: boolean;
  /**
   * 范围模式下滑块起点的可访问名称。
   * @en Accessible name of the range start thumb.
   */
  rangeStartLabel?: string;
  /**
   * 范围模式下滑块终点的可访问名称。
   * @en Accessible name of the range end thumb.
   */
  rangeEndLabel?: string;
}

/** 滑块事件。 */
export interface Emits {
  /** 值变化。 */
  'update:modelValue': [value: SliderValue];
  /** 值变化后触发。 */
  change: [value: SliderValue];
}

/** 滑块实例。 */
export interface Expose {
  /** 根元素。 */
  root: HTMLElement | null;
  /** 聚焦第一个滑块。 */
  focus: () => void;
  /** 失焦。 */
  blur: () => void;
}
</script>

<script setup lang="ts">
import { useComponentProps, useComponentSize } from '@uilo/kit-config';
import { computed, ref } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: 0,
  range: false,
  min: 0,
  max: 100,
  step: 1,
  disabled: false,
  showValue: true,
  size: 'md',
  formatValue: undefined,
  id: undefined,
  name: '',
  ariaLabel: '',
  ariaLabelledby: '',
  ariaDescribedby: '',
  required: false,
  invalid: false,
  rangeStartLabel: '',
  rangeEndLabel: '',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('USlider', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'USlider');
const root = ref<HTMLElement>();
const isRange = computed(() => props.range || Array.isArray(props.modelValue));

const clamp = (value: number): number => {
  const safe = Number.isFinite(value) ? value : props.min;
  return Math.min(props.max, Math.max(props.min, safe));
};

const singleValue = computed(() => {
  const raw = Array.isArray(props.modelValue) ? props.modelValue[0] : props.modelValue;
  return clamp(raw ?? props.min);
});

const rangeValues = computed<[number, number]>(() => {
  if (!Array.isArray(props.modelValue)) return [props.min, props.max];
  const first = clamp(props.modelValue[0] ?? props.min);
  const second = clamp(props.modelValue[1] ?? props.max);
  return first <= second ? [first, second] : [second, first];
});

const lowValue = computed(() => rangeValues.value[0]);
const highValue = computed(() => rangeValues.value[1]);
const percentOf = (value: number): number =>
  props.max === props.min ? 0 : ((value - props.min) / (props.max - props.min)) * 100;

const fillStyle = computed(() => {
  if (!isRange.value) return { left: '0%', right: `${100 - percentOf(singleValue.value)}%` };
  return { left: `${percentOf(lowValue.value)}%`, right: `${100 - percentOf(highValue.value)}%` };
});

const format = (value: number): string =>
  props.formatValue ? props.formatValue(value) : String(value);

const displayValue = computed(() =>
  isRange.value
    ? `${format(lowValue.value)} – ${format(highValue.value)}`
    : format(singleValue.value),
);

const emitValue = (value: SliderValue): void => {
  emit('update:modelValue', value);
  emit('change', value);
};

const onSingleInput = (event: Event): void => {
  emitValue(clamp(Number((event.target as HTMLInputElement).value)));
};

const onLowInput = (event: Event): void => {
  const next = Math.min(clamp(Number((event.target as HTMLInputElement).value)), highValue.value);
  emitValue([next, highValue.value]);
};

const onHighInput = (event: Event): void => {
  const next = Math.max(clamp(Number((event.target as HTMLInputElement).value)), lowValue.value);
  emitValue([lowValue.value, next]);
};

const roundStep = (value: number): number => {
  const step = props.step > 0 ? props.step : 1;
  const stepped = Math.round((value - props.min) / step) * step + props.min;
  return Number(stepped.toFixed(10));
};

const dragging = ref(false);
const activeRangeThumb = ref<'low' | 'high' | null>(null);

const valueFromPointer = (event: PointerEvent): number => {
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
  const ratio = rect.width ? (event.clientX - rect.left) / rect.width : 0;
  return roundStep(props.min + Math.min(1, Math.max(0, ratio)) * (props.max - props.min));
};

const updateFromPointer = (event: PointerEvent): void => {
  const next = valueFromPointer(event);
  if (!isRange.value) {
    emitValue(clamp(next));
    return;
  }
  if (!activeRangeThumb.value) {
    activeRangeThumb.value =
      Math.abs(next - lowValue.value) <= Math.abs(next - highValue.value) ? 'low' : 'high';
  }
  if (activeRangeThumb.value === 'low') {
    emitValue([Math.min(next, highValue.value), highValue.value]);
  } else {
    emitValue([lowValue.value, Math.max(next, lowValue.value)]);
  }
};

const onTrackPointerDown = (event: PointerEvent): void => {
  if (props.disabled) return;
  const target = event.target as HTMLElement | null;
  if (target?.closest('.u-slider__input')) return;
  dragging.value = true;
  activeRangeThumb.value = null;
  (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
  updateFromPointer(event);
};

const onTrackPointerMove = (event: PointerEvent): void => {
  if (!dragging.value || props.disabled) return;
  updateFromPointer(event);
};

const onTrackPointerUp = (event: PointerEvent): void => {
  dragging.value = false;
  activeRangeThumb.value = null;
  (event.currentTarget as HTMLElement).releasePointerCapture?.(event.pointerId);
};

const focus = (): void => {
  root.value?.querySelector<HTMLInputElement>('input[type="range"]')?.focus();
};
const blur = (): void => {
  root.value?.querySelector<HTMLInputElement>('input[type="range"]:focus')?.blur();
};

defineExpose({ root, focus, blur });
</script>

<template>
  <div
    ref="root"
    class="u-slider"
    :class="[
      `u-slider--${resolvedSize}`,
      { 'is-disabled': disabled, 'is-invalid': invalid, 'is-range': isRange },
    ]"
  >
    <div
      class="u-slider__track"
      @pointerdown="onTrackPointerDown"
      @pointermove="onTrackPointerMove"
      @pointerup="onTrackPointerUp"
      @pointercancel="onTrackPointerUp"
    >
      <span class="u-slider__rail" aria-hidden="true" />
      <span class="u-slider__fill" :style="fillStyle" aria-hidden="true" />
      <input
        v-if="!isRange"
        :id="id"
        class="u-slider__input"
        type="range"
        :min="min"
        :max="max"
        :step="step"
        :value="singleValue"
        :disabled="disabled"
        :aria-label="ariaLabel || undefined"
        :aria-labelledby="ariaLabelledby || undefined"
        :aria-describedby="ariaDescribedby || undefined"
        :aria-valuetext="format(singleValue)"
        :aria-required="required ? 'true' : undefined"
        :aria-invalid="invalid ? 'true' : undefined"
        @input="onSingleInput"
      />
      <template v-else>
        <input
          :id="id ? `${id}-start` : undefined"
          class="u-slider__input"
          type="range"
          :min="min"
          :max="max"
          :step="step"
          :value="lowValue"
          :disabled="disabled"
          :aria-label="rangeStartLabel || ariaLabel || undefined"
          :aria-labelledby="ariaLabelledby || undefined"
          :aria-describedby="ariaDescribedby || undefined"
          :aria-valuetext="format(lowValue)"
          :aria-required="required ? 'true' : undefined"
          :aria-invalid="invalid ? 'true' : undefined"
          @input="onLowInput"
        />
        <input
          :id="id ? `${id}-end` : undefined"
          class="u-slider__input"
          type="range"
          :min="min"
          :max="max"
          :step="step"
          :value="highValue"
          :disabled="disabled"
          :aria-label="rangeEndLabel || ariaLabel || undefined"
          :aria-labelledby="ariaLabelledby || undefined"
          :aria-describedby="ariaDescribedby || undefined"
          :aria-valuetext="format(highValue)"
          :aria-required="required ? 'true' : undefined"
          :aria-invalid="invalid ? 'true' : undefined"
          @input="onHighInput"
        />
      </template>
    </div>
    <output
      v-if="showValue"
      class="u-slider__value"
      :for="isRange && id ? `${id}-start ${id}-end` : id"
    >
      {{ displayValue }}
    </output>
    <template v-if="name">
      <input v-if="!isRange" type="hidden" :name="name" :value="singleValue" />
      <template v-else>
        <input type="hidden" :name="name" :value="lowValue" />
        <input type="hidden" :name="name" :value="highValue" />
      </template>
    </template>
  </div>
</template>

<style scoped>
.u-slider {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  width: 100%;
}

.u-slider.is-disabled {
  opacity: 0.5;
}

.u-slider__track {
  position: relative;
  flex: 1;
  min-width: 0;
  height: var(--uilo-space-6);
  cursor: pointer;
  touch-action: none;
}

.u-slider--sm .u-slider__track {
  height: calc(var(--uilo-space-4) + var(--uilo-space-1));
}

.u-slider--lg .u-slider__track {
  height: calc(var(--uilo-space-6) + var(--uilo-space-1));
}

.u-slider__rail,
.u-slider__fill {
  position: absolute;
  top: 50%;
  height: var(--uilo-size-4);
  border-radius: var(--uilo-radius-full);
  transform: translateY(-50%);
}

.u-slider--sm .u-slider__rail,
.u-slider--sm .u-slider__fill {
  height: var(--uilo-size-3);
}

.u-slider--lg .u-slider__rail,
.u-slider--lg .u-slider__fill {
  height: var(--uilo-size-6);
}

.u-slider__rail {
  right: 0;
  left: 0;
  background: var(--uilo-color-bg-accent);
}

.u-slider__fill {
  background: var(--uilo-color-action-primary);
}

.u-slider.is-invalid .u-slider__fill {
  background: var(--uilo-color-state-danger);
}

.u-slider__input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  appearance: none;
  background: transparent;
  pointer-events: none;
}

.u-slider__input::-webkit-slider-runnable-track {
  height: 100%;
  background: transparent;
}

.u-slider__input::-moz-range-track {
  height: 100%;
  background: transparent;
}

.u-slider__input::-webkit-slider-thumb {
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
  margin-top: calc((var(--uilo-space-6) - var(--uilo-size-16)) / 2);
  appearance: none;
  border: var(--uilo-border-width-strong) solid var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-surface);
  cursor: grab;
  pointer-events: auto;
}

.u-slider__input::-moz-range-thumb {
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
  border: var(--uilo-border-width-strong) solid var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-surface);
  cursor: grab;
  pointer-events: auto;
}

.u-slider--sm .u-slider__input::-webkit-slider-thumb {
  width: var(--uilo-size-12);
  height: var(--uilo-size-12);
  margin-top: calc((var(--uilo-space-4) + var(--uilo-space-1) - var(--uilo-size-12)) / 2);
}

.u-slider--sm .u-slider__input::-moz-range-thumb {
  width: var(--uilo-size-12);
  height: var(--uilo-size-12);
}

.u-slider--lg .u-slider__input::-webkit-slider-thumb {
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
  margin-top: calc((var(--uilo-space-6) + var(--uilo-space-1) - var(--uilo-size-20)) / 2);
}

.u-slider--lg .u-slider__input::-moz-range-thumb {
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
}

@media (hover: hover) and (pointer: fine) {
  .u-slider__input:hover::-webkit-slider-thumb {
    border-color: var(--uilo-color-action-primary-hover);
  }

  .u-slider__input:hover::-moz-range-thumb {
    border-color: var(--uilo-color-action-primary-hover);
  }
}

.u-slider__input:active::-webkit-slider-thumb {
  cursor: grabbing;
}

.u-slider__input:active::-moz-range-thumb {
  cursor: grabbing;
}

.u-slider:where(.is-invalid) .u-slider__input::-webkit-slider-thumb {
  border-color: var(--uilo-color-state-danger);
}

.u-slider:where(.is-invalid) .u-slider__input::-moz-range-thumb {
  border-color: var(--uilo-color-state-danger);
}

.u-slider.is-disabled .u-slider__track {
  cursor: not-allowed;
}

.u-slider:where(.is-disabled) .u-slider__input::-webkit-slider-thumb {
  cursor: not-allowed;
}

.u-slider:where(.is-disabled) .u-slider__input::-moz-range-thumb {
  cursor: not-allowed;
}

@media (pointer: coarse), (width <= 640px) {
  .u-slider__track,
  .u-slider--sm .u-slider__track,
  .u-slider--lg .u-slider__track {
    height: var(--uilo-control-height-touch-min);
  }

  .u-slider__input::-webkit-slider-thumb,
  .u-slider--sm .u-slider__input::-webkit-slider-thumb,
  .u-slider--lg .u-slider__input::-webkit-slider-thumb {
    width: var(--uilo-size-24);
    height: var(--uilo-size-24);
    margin-top: calc((var(--uilo-control-height-touch-min) - var(--uilo-size-24)) / 2);
  }

  .u-slider__input::-moz-range-thumb,
  .u-slider--sm .u-slider__input::-moz-range-thumb,
  .u-slider--lg .u-slider__input::-moz-range-thumb {
    width: var(--uilo-size-24);
    height: var(--uilo-size-24);
  }
}

.u-slider__value {
  flex-shrink: 0;
  min-width: 3ch;
  color: var(--uilo-color-text-secondary);
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.u-slider.is-range .u-slider__value {
  min-width: 7ch;
}
</style>
