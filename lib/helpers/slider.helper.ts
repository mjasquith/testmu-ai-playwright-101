import { type Page, type Locator } from '@playwright/test';

export const dragSliderToValue = async (page: Page, sliderLocator: Locator, value: number, buttonWidth: number = 24) => {
  const sliderBox = await sliderLocator.boundingBox();
  if (!sliderBox) {
    return;
  }
  const sliderWidth = sliderBox.width - buttonWidth;
  const midHeight = sliderBox.y + (sliderBox.height / 2);

  const sliderValue = Number(await sliderLocator.getAttribute('value'));
  const sliderMin = Number(await sliderLocator.getAttribute('min'));
  const sliderMax = Number(await sliderLocator.getAttribute('max'));
  const sliderRange = (sliderMax - sliderMin);
  const startingOffset = sliderValue / sliderRange * sliderWidth;
  const targetOffset = (value - sliderMin) / sliderRange * sliderWidth;

  const startingPositionX = sliderBox.x + (buttonWidth / 2) + startingOffset;
  const targetPositionX = sliderBox.x + (buttonWidth / 2) + targetOffset;

  await page.mouse.move(startingPositionX, midHeight);
  await page.mouse.down();
  await page.mouse.move(targetPositionX, midHeight);
  await page.mouse.up();
}
