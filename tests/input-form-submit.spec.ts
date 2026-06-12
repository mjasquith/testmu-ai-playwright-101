import { test, expect } from '@fixtures/pages.fixture';

test('Simple form displays correct message', async ({ seleniumPlayground }) => {

  await test.step('Open the site and click "Input Form Submit"', async () => {
    await seleniumPlayground.page.goto('/selenium-playground');
    await seleniumPlayground.awaitPageStability();
    await seleniumPlayground.page.getByRole('link', { name: 'Input Form Submit' }).click();
  });

  await test.step('Click "Submit" without filling in any fields', async () => {
    await seleniumPlayground.page.getByRole('button', { name: 'Submit' }).click();
  });

  await test.step('Assert "Please fill in the fields" error message', async () => {
    // NB the form uses HTML5 form validation so there is no error message in the DOM, 
    // instead we need to check the validation message of the field 
    // (which doesn't match the provided error message in the Test Scenario!)
    const nameField = seleniumPlayground.page.getByRole('textbox', { name: 'Name' });
    const validationMessage = await nameField.evaluate((el) => (el as HTMLInputElement).validationMessage);
    expect(validationMessage).toMatch(/(Please fill|Fill) (in|out) this field/);
  });

  await test.step('Fill in Name, Email, and other fields', async () => {
    await seleniumPlayground.page.getByRole('textbox', { name: 'Name' }).fill('John Doe');
    await seleniumPlayground.page.getByRole('textbox', { name: 'Email' }).fill('johndoe@example.com');
    await seleniumPlayground.page.getByRole('textbox', { name: 'Password' }).fill('password123');
    await seleniumPlayground.page.getByRole('textbox', { name: 'Company' }).fill('Example Inc.');
    await seleniumPlayground.page.getByRole('textbox', { name: 'Website' }).fill('https://example.com');
    await seleniumPlayground.page.getByPlaceholder('City').fill('New York');
    await seleniumPlayground.page.getByPlaceholder('Address 1').fill('123 Main St');
    await seleniumPlayground.page.getByPlaceholder('Address 2').fill('Suite 100');
    await seleniumPlayground.page.getByPlaceholder('State').fill('NY');
    await seleniumPlayground.page.getByPlaceholder('Zip Code').fill('10010');
  });

  await test.step('Select "United States" as the Country using the text property', async () => {
    await seleniumPlayground.page.getByRole('combobox').selectOption({ label: 'United States' });
  });

  await test.step('Fill in all fields and click "Submit"', async () => {
    // "Fill in all fields" is already done in previous steps, so we just need to click submit here
    await seleniumPlayground.page.getByRole('button', { name: 'Submit' }).click();
  });

  await test.step('Validate the success message "Thanks for contacting us, we will get back to you shortly."', async () => {
    await expect(seleniumPlayground.page.getByText('Thanks for contacting us, we will get back to you shortly.')).toBeVisible();
  });
});

