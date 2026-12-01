import { test as base } from '@playwright/test';
import { PlaywrightHomePage } from '../pages/PlaywrightHomePage';

/**
 * Fixtures own setup, so tests do not repeat it and do not depend on order.
 *
 * A test that receives `homePage` is guaranteed to be on a loaded page, no
 * matter which other tests ran before it.
 */
type Fixtures = {
  homePage: PlaywrightHomePage;
};

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new PlaywrightHomePage(page);
    await homePage.open();
    await homePage.expectLoaded();
    await use(homePage);
  },
});

export { expect } from '@playwright/test';
