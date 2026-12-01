import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Base for page objects.
 *
 * The point of inheriting from this is not DRY for its own sake: it keeps
 * navigation assertions and waiting rules in one place, so a page object
 * only describes what makes that page different.
 */
export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** Navigates to a path relative to `baseURL` and waits for the DOM. */
  async open(path = '/'): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /** Asserts the browser landed on the expected path (not the full URL). */
  async expectPath(expected: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${expected.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));
  }

  /** Returns the element only when it is attached, without failing the test. */
  async exists(locator: Locator): Promise<boolean> {
    return (await locator.count()) > 0;
  }
}
