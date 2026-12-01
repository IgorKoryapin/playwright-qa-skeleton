import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../helpers/apiClient';

type ApiFixtures = {
  api: ApiClient;
};

/**
 * API tests do not need a browser, so they get their own fixture and their
 * own project in `playwright.config.ts`. A failing API contract should never
 * be reported as a broken UI.
 */
export const test = base.extend<ApiFixtures>({
  api: async ({ request }, use) => {
    const baseUrl = process.env.API_URL ?? 'https://jsonplaceholder.typicode.com';
    await use(new ApiClient(request, baseUrl));
  },
});

export { expect };
