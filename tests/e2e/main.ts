import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import AccessibilityDemo from '../../examples/AccessibilityDemo.vue';
import BasicDemo from '../../examples/BasicDemo.vue';
import FeaturesDemo from '../../examples/FeaturesDemo.vue';
import RangeDemo from '../../examples/RangeDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

createApp(BasicDemo).mount('#app');

for (const [id, component] of [
  ['features', FeaturesDemo],
  ['range', RangeDemo],
  ['accessibility', AccessibilityDemo],
  ['coverage', CoverageDemo],
] as const) {
  const container = document.createElement('div');
  container.id = id;
  document.body.appendChild(container);
  createApp(component).mount(container);
}
