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
