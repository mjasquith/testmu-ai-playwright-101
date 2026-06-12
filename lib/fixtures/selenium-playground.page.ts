import { type Page } from '@playwright/test';

export class SeleniumPlaygroundPage {
  
  readonly page: Page

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Wait for the page to be in a stable state after navigation, before interacting with it.
   * This is necessary because the pages under test appear to reset their DOM state very shortly
   * after the initial load, which can cause interactions to fail if they occur too early. In a real test suite,
   * we would want to implement a more robust solution to this problem, but for the purposes of this demo,
   * we'll use a simple method that waits for a specific API call to return, which seems to correlate with
   * the page being stable and ready for interaction.
   */
  async awaitPageStability() {
    await this.page.waitForResponse('https://auth.lambdatest.com/api/country-details');
  }
}
