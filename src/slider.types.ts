/** 滑块属性。 */
export interface Props {
  /** 当前值。 */
  modelValue?: number;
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
  /** 原生 id。 */
  id?: string;
}

/** 滑块事件。 */
export interface Emits {
  /** 值变化。 */
  'update:modelValue': [value: number];
  /** 值变化后触发。 */
  change: [value: number];
}
