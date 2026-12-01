import { test, expect } from '../../fixtures/test';

test.describe('Home page', () => {
  test('renders the hero heading and the page title', async ({ homePage }) => {
    await expect(homePage.heroHeading).toBeVisible();
    await expect(homePage.page).toHaveTitle(/Playwright/i);
  });

  test('navigates to the docs section', async ({ homePage }) => {
    await homePage.goToDocs();
    await expect(homePage.page).toHaveURL(/\/docs\//);
  });
});
