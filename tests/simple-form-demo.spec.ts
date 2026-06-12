import { test, expect } from '@fixtures/pages.fixture';

test('Test Scenario 1 - Simple form', async ({ seleniumPlayground }) => {

  await test.step('Open TestMu AI’s Selenium Playground', async () => {
    await seleniumPlayground.page.goto('/selenium-playground');
    await seleniumPlayground.awaitPageStability();
  });

  await test.step('Click "Simple Form Demo"', async () => {
    await seleniumPlayground.page.getByRole('link', { name: 'Simple Form Demo' }).click();
  });

  await test.step('Validate that the URL contains “simple-form-demo”.', async () => {
    await expect(seleniumPlayground.page).toHaveURL(/.*simple-form-demo/);
  });

  // Step 4. Create a variable for the test message
  const message = 'Welcome to TestMU AI';

  await test.step('Use the variable to enter values in the “Enter Message” text box.', async () => {
    await seleniumPlayground.awaitPageStability();
    const userMessageInput = seleniumPlayground.page.getByRole('textbox', { name: 'Please enter your message' });
    await userMessageInput.fill(message);
  });
  
  await test.step('Click “Get Checked Value”.', async () => {
    await seleniumPlayground.page.getByRole('button', { name: 'Get Checked Value' }).click();
  });

  await test.step('Validate the message is displayed under the “Your Message:” section.', async () => {
    await seleniumPlayground.page.getByRole('button', { name: 'Get Checked Value' }).click();
    await expect(seleniumPlayground.page.locator('#message')).toHaveText(message);
  });

});

