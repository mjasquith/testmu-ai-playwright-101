import { SeleniumPlaygroundPage } from '@fixtures/selenium-playground.page';
import {test as base, expect } from '@fixtures/lambdatest.fixture';

type TestPages = {
    seleniumPlayground: SeleniumPlaygroundPage;
}

export const test = base.extend<TestPages> ({
    seleniumPlayground: async ({ page }, use) => {
        await use(new SeleniumPlaygroundPage(page));
    },
});

export { expect }
