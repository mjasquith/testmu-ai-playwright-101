import { test, expect } from '@fixtures/pages.fixture';
import { dragSliderToValue } from '@helpers/slider.helper';

test('Test Scenario 2 - Drag & drop slider', async ({ seleniumPlayground }) => {

  const sliderGroupLocator = seleniumPlayground.page.locator('#slider3');

  await test.step('Open the site and click “Drag & Drop Sliders”.', async () => {
    await seleniumPlayground.page.goto('/selenium-playground');
    await seleniumPlayground.awaitPageStability();
    await seleniumPlayground.page.getByRole('link', { name: 'Drag & Drop Sliders' }).click();
    await seleniumPlayground.awaitPageStability();
  });

  await test.step('Select the slider “Default value 15” and drag the bar to make it 95', async () => {
    const sliderLocator = sliderGroupLocator.getByRole('slider');
    await dragSliderToValue(seleniumPlayground.page, sliderLocator, 95);
    await expect(sliderGroupLocator.locator('#rangeSuccess')).toContainText('95', { timeout: 1_000 });
  });

});

