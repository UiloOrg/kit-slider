import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('slider：键盘、范围、尺寸与可访问性', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const volume = page.locator('#volume');
  await expect(volume).toHaveValue('40');
  await expect(volume).toHaveAttribute('aria-label', '音量');
  await volume.focus();
  await page.keyboard.press('ArrowRight');
  await expect(volume).toHaveValue('41');
  await page.keyboard.press('End');
  await expect(volume).toHaveValue('100');
  await page.keyboard.press('Home');
  await expect(volume).toHaveValue('0');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#app .u-slider__value')).toHaveText('1');
  await captureStep(page, testInfo, '02-basic');

  const features = page.locator('#features');
  const sizes = features.locator('.demo-item').nth(1);
  await expect(sizes.locator('.u-slider--sm')).toHaveCount(1);
  await expect(sizes.locator('.u-slider--md')).toHaveCount(1);
  await expect(sizes.locator('.u-slider--lg')).toHaveCount(1);
  await expect(features.locator('.u-slider.is-invalid')).toHaveCount(1);
  await expect(features.locator('.u-slider.is-disabled')).toHaveCount(1);
  await captureStep(page, testInfo, '03-sizes');

  const rangeDemo = page.locator('#range');
  const start = rangeDemo.locator('#price-start');
  const end = rangeDemo.locator('#price-end');
  await expect(start).toHaveValue('25');
  await expect(end).toHaveValue('75');
  await expect(start).toHaveAttribute('aria-label', '最低价格');
  await expect(end).toHaveAttribute('aria-label', '最高价格');
  await expect(rangeDemo.locator('.u-slider:has(#price-start) .u-slider__value')).toHaveText(
    '¥25 – ¥75',
  );
  await start.focus();
  await page.keyboard.press('ArrowRight');
  await expect(start).toHaveValue('30');
  const track = rangeDemo.locator('.u-slider:has(#price-start) .u-slider__track');
  const box = await track.boundingBox();
  if (!box) throw new Error('missing range track');
  await track.click({ position: { x: box.width / 2, y: box.height / 2 } });
  await expect(start).toHaveValue('50');
  await expect(end).toHaveValue('75');
  await captureStep(page, testInfo, '04-range');

  const warmth = page.getByRole('slider', { name: '色温' });
  await expect(warmth).toHaveAttribute('aria-required', 'true');
  await expect(warmth).toHaveAttribute('aria-describedby', 'warmth-hint');
  await expect(warmth).toHaveAttribute('aria-valuetext', '50 K');
  await warmth.focus();
  await page.keyboard.press('End');
  await expect(warmth).toHaveAttribute('aria-valuetext', '100 K');
  await captureStep(page, testInfo, '05-a11y');

  expect(errors).toEqual([]);
});

test('slider：范围终点输入、轨道拖拽与 focus/blur 暴露', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const rangeDemo = page.locator('#range');
  const start = rangeDemo.locator('#price-start');
  const end = rangeDemo.locator('#price-end');
  await end.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(end).toHaveValue('70');
  await expect(rangeDemo.locator('.u-slider:has(#price-start) .u-slider__value')).toHaveText(
    '¥25 – ¥70',
  );
  const rangeTrack = rangeDemo.locator('.u-slider:has(#price-start) .u-slider__track');
  const rangeBox = await rangeTrack.boundingBox();
  if (!rangeBox) throw new Error('missing range track');
  await rangeTrack.click({ position: { x: rangeBox.width * 0.95, y: rangeBox.height / 2 } });
  await expect(start).toHaveValue('25');
  await expect(end).toHaveValue('95');
  await captureStep(page, testInfo, '06-range-high', { selector: '#range' });

  const volume = page.locator('#volume');
  const singleTrack = page.locator('#app .u-slider:has(#volume) .u-slider__track');
  const singleBox = await singleTrack.boundingBox();
  if (!singleBox) throw new Error('missing single track');
  const y = singleBox.y + singleBox.height / 2;
  await page.mouse.move(singleBox.x + singleBox.width * 0.2, y);
  await page.mouse.down();
  await page.mouse.move(singleBox.x + singleBox.width * 0.6, y, { steps: 4 });
  await page.mouse.up();
  await expect(volume).not.toHaveValue('40');
  const draggedValue = await volume.inputValue();
  expect(Number(draggedValue)).toBeGreaterThan(40);
  await expect(page.locator('#app .u-slider:has(#volume) .u-slider__value')).toHaveText(
    draggedValue,
  );
  await captureStep(page, testInfo, '07-pointer-drag', { selector: '#app' });

  const coverage = page.locator('#coverage');
  const coverageInput = coverage.locator('#coverage-slider');
  await coverage.locator('#slider-focus').click();
  await expect(coverageInput).toBeFocused();
  await coverage.locator('#slider-blur').click();
  await expect(coverageInput).not.toBeFocused();
  await captureStep(page, testInfo, '08-focus-expose', { selector: '#coverage' });

  expect(errors).toEqual([]);
});
