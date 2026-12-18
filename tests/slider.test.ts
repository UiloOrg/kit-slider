import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';

import { USlider } from '../src';

const mockTrackRect = (element: Element, width: number): void => {
  vi.spyOn(element, 'getBoundingClientRect').mockReturnValue({
    x: 0,
    y: 0,
    left: 0,
    top: 0,
    right: width,
    bottom: 32,
    width,
    height: 32,
    toJSON: () => ({}),
  } as DOMRect);
};

const pointer = (type: string, clientX: number): PointerEvent =>
  new PointerEvent(type, { bubbles: true, clientX, pointerId: 1 });

describe('USlider', () => {
  it('显示当前值', () => {
    const wrapper = mount(USlider, { props: { modelValue: 40 } });
    expect(wrapper.find('input').element.value).toBe('40');
    expect(wrapper.text()).toContain('40');
  });

  it('输入后回传数值', async () => {
    const wrapper = mount(USlider, { props: { modelValue: 40 } });
    await wrapper.find('input').setValue('60');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([60]);
  });
});

describe('USlider range and accessibility', () => {
  it('范围模式渲染双滑块并格式化输出', () => {
    const wrapper = mount(USlider, {
      props: {
        modelValue: [25, 75],
        id: 'price',
        formatValue: (value: number) => `${value}%`,
        rangeStartLabel: '最低价格',
        rangeEndLabel: '最高价格',
      },
    });
    const inputs = wrapper.findAll('input[type="range"]');
    expect(inputs).toHaveLength(2);
    expect(inputs[0]!.element.value).toBe('25');
    expect(inputs[1]!.element.value).toBe('75');
    expect(inputs[0]!.attributes('aria-label')).toBe('最低价格');
    expect(inputs[1]!.attributes('aria-label')).toBe('最高价格');
    expect(inputs[0]!.attributes('aria-valuetext')).toBe('25%');
    expect(inputs[1]!.attributes('aria-valuetext')).toBe('75%');
    expect(wrapper.find('.u-slider__value').text()).toBe('25% – 75%');
    expect(wrapper.find('output').attributes('for')).toBe('price-start price-end');
  });

  it('范围端点不会交叉', async () => {
    const wrapper = mount(USlider, { props: { modelValue: [30, 70] } });
    const [low, high] = wrapper.findAll('input[type="range"]');
    await low!.setValue('80');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([[70, 70]]);
    await high!.setValue('10');
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([[30, 30]]);
  });

  it('数组值自动进入范围模式并渲染隐藏表单值', () => {
    const wrapper = mount(USlider, {
      props: {
        modelValue: [20, 60],
        name: 'price',
        rangeStartLabel: '最低',
        rangeEndLabel: '最高',
      },
    });
    expect(wrapper.classes()).toContain('is-range');
    const hidden = wrapper.findAll('input[type="hidden"]');
    expect(hidden.map((input) => input.attributes('name'))).toEqual(['price', 'price']);
    expect(hidden.map((input) => input.element.value)).toEqual(['20', '60']);
  });

  it('支持尺寸、错误态与禁用态', () => {
    const wrapper = mount(USlider, {
      props: { modelValue: 40, size: 'lg', invalid: true, disabled: true, required: true },
    });
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['u-slider--lg', 'is-invalid', 'is-disabled']),
    );
    const input = wrapper.find('input[type="range"]');
    expect(input.attributes('disabled')).toBeDefined();
    expect(input.attributes('aria-invalid')).toBe('true');
    expect(input.attributes('aria-required')).toBe('true');
  });

  it('暴露 focus 与 blur', () => {
    const wrapper = mount(USlider, { props: { modelValue: 40 }, attachTo: document.body });
    const vm = wrapper.vm as unknown as { focus: () => void; blur: () => void };
    const input = wrapper.find('input[type="range"]').element as HTMLInputElement;
    vm.focus();
    expect(document.activeElement).toBe(input);
    vm.blur();
    expect(document.activeElement).not.toBe(input);
    wrapper.unmount();
  });
});

describe('USlider pointer interaction', () => {
  it('单值轨道按下、拖动与抬起按步长提交', () => {
    const wrapper = mount(USlider, { props: { modelValue: 0, step: 10 } });
    const track = wrapper.find('.u-slider__track').element as HTMLElement;
    mockTrackRect(track, 200);
    const setCapture = vi.spyOn(track, 'setPointerCapture').mockImplementation(() => undefined);
    const releaseCapture = vi
      .spyOn(track, 'releasePointerCapture')
      .mockImplementation(() => undefined);

    track.dispatchEvent(pointer('pointerdown', 100));
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([50]);
    expect(setCapture).toHaveBeenCalledWith(1);

    track.dispatchEvent(pointer('pointermove', 150));
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([80]);

    track.dispatchEvent(pointer('pointermove', 250));
    expect(wrapper.emitted('update:modelValue')?.[2]).toEqual([100]);

    track.dispatchEvent(pointer('pointerup', 250));
    expect(releaseCapture).toHaveBeenCalledWith(1);

    track.dispatchEvent(pointer('pointermove', 20));
    expect(wrapper.emitted('update:modelValue')).toHaveLength(3);
  });

  it('忽略内部输入与禁用态，并在零宽度和无效步长下回退', () => {
    const child = mount(USlider, { props: { modelValue: 20 } });
    const input = child.find('.u-slider__input').element as HTMLElement;
    input.dispatchEvent(pointer('pointerdown', 100));
    expect(child.emitted('update:modelValue')).toBeUndefined();

    const disabled = mount(USlider, { props: { modelValue: 20, disabled: true } });
    const disabledTrack = disabled.find('.u-slider__track').element as HTMLElement;
    mockTrackRect(disabledTrack, 200);
    disabledTrack.dispatchEvent(pointer('pointerdown', 100));
    disabledTrack.dispatchEvent(pointer('pointermove', 120));
    expect(disabled.emitted('update:modelValue')).toBeUndefined();

    const zero = mount(USlider, {
      props: { modelValue: 40, min: 20, max: 60, step: 0 },
    });
    const zeroTrack = zero.find('.u-slider__track').element as HTMLElement;
    mockTrackRect(zeroTrack, 0);
    vi.spyOn(zeroTrack, 'setPointerCapture').mockImplementation(() => undefined);
    zeroTrack.dispatchEvent(pointer('pointerdown', 100));
    expect(zero.emitted('update:modelValue')?.[0]).toEqual([20]);
  });

  it('范围模式按距离选择起点或终点并保持顺序', () => {
    const wrapper = mount(USlider, { props: { modelValue: [20, 80], step: 5 } });
    const track = wrapper.find('.u-slider__track').element as HTMLElement;
    mockTrackRect(track, 100);
    vi.spyOn(track, 'setPointerCapture').mockImplementation(() => undefined);
    vi.spyOn(track, 'releasePointerCapture').mockImplementation(() => undefined);

    track.dispatchEvent(pointer('pointerdown', 10));
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([[10, 80]]);

    track.dispatchEvent(pointer('pointermove', 90));
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([[80, 80]]);

    track.dispatchEvent(pointer('pointerup', 90));

    track.dispatchEvent(pointer('pointerdown', 95));
    expect(wrapper.emitted('update:modelValue')?.[2]).toEqual([[20, 95]]);

    track.dispatchEvent(pointer('pointermove', 5));
    expect(wrapper.emitted('update:modelValue')?.[3]).toEqual([[20, 20]]);

    track.dispatchEvent(pointer('pointercancel', 5));
    expect(wrapper.emitted('change')?.at(-1)).toEqual([[20, 20]]);
  });
});
