import { expect, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page object for playwright.dev.
 *
 * Kept small on purpose: a page object should expose what the tests need and
 * nothing else. Selectors live here, not in the tests, so a markup change is
 * one edit instead of twenty.
 */
export class PlaywrightHomePage extends BasePage {
  readonly heroHeading;
  readonly docsLink;
  readonly apiLink;
  readonly searchButton;

  constructor(page: Page) {
    super(page);
    this.heroHeading = page.getByRole('heading', { level: 1 });
    this.docsLink = page.getByRole('link', { name: /docs/i }).first();
    this.apiLink = page.getByRole('link', { name: /api/i }).first();
    this.searchButton = page.getByRole('button', { name: /search/i }).first();
  }

  async open(): Promise<void> {
    await super.open('/');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.heroHeading).toBeVisible();
    await expect(this.page).toHaveTitle(/Playwright/i);
  }

  async goToDocs(): Promise<void> {
    await this.docsLink.click();
    await this.page.waitForURL(/\/docs\//);
  }
}
