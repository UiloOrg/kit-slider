import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { USlider } from '../src';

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
