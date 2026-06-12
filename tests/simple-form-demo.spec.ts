import { test, expect } from '@fixtures/pages.fixture';

test('Simple form displays correct message', async ({ seleniumPlayground }) => {

  await test.step('Open site, navigate to page and confirm URL', async () => {
    await seleniumPlayground.page.goto('/selenium-playground');
    await seleniumPlayground.awaitPageStability();
    await seleniumPlayground.page.getByRole('link', { name: 'Simple Form Demo' }).click();
    await expect(seleniumPlayground.page).toHaveURL(/.*simple-form-demo/);
  });

  const userMessageInput = seleniumPlayground.page.getByRole('textbox', { name: 'Please enter your message' });

  await test.step('Enter, submit, and verify display of message', async () => {
    await seleniumPlayground.awaitPageStability();
    const message = 'Welcome to TestMU AI';
    await userMessageInput.fill(message);

    await seleniumPlayground.page.getByRole('button', { name: 'Get Checked Value' }).click();

    await expect(seleniumPlayground.page.locator('#message')).toHaveText(message);
  });

});

