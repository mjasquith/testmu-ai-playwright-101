import { test as base, expect, chromium } from '@playwright/test';
import { type Page, type Browser } from '@playwright/test';
import { CapabilitiesBuilder } from '@remote/capabilities';

const test = base.extend<{ page: Page }>({
  page: async ({ page }, use, testInfo) => {

    let browser: Browser | null = null;
    const isLambdaTest = testInfo.project.name.startsWith('lambdatest::');

    if (isLambdaTest) {
      const builder = new CapabilitiesBuilder(testInfo.project.name)
        .setLTCredentials()
        .setBuildInfo({name: testInfo.title, build: process.env.BUILD_NUMBER || undefined});
      const capabilitiesJson = builder.asJSONString();

      browser = await chromium.connect(
        `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(capabilitiesJson)}`,
      );
      page = await browser.newPage();
    }

    await use(page);

    if (isLambdaTest) {
      if (testInfo.status === testInfo.expectedStatus) {
        await page.evaluate(
          (_) => {},
          `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'passed' } })}`,
        );
      } else {
        await page.evaluate(
          (_) => {},
          `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'failed' } })}`,
        );
      }

      await page.close();
      if (browser) {
        await browser.close();
      }
    }
  },
});

export { test, expect };
