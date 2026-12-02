import type { Props as USliderProps, Emits as USliderEmits } from './USlider.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    USlider?: UiloComponentDefault<USliderProps, USliderEmits, object>;
  }
}
