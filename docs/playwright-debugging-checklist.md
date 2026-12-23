# Debugging flaky Playwright tests: a practical TypeScript checklist

A test that passes locally but fails in CI is not automatically a Playwright bug. It may rely on unstable data, a shared session, a timing assumption, an external service or a missing environment variable. The goal is to find which assumption is wrong, not simply increase the timeout.

This guide uses the UI and API projects in this [free starter repository](../README.en.md). The commands assume Node.js and the project's dependencies are installed. For a fresh clone, run `npm ci` and `npx playwright install chromium` first.

## 1. Narrow down the failure

Start with the smallest reproducible case.

```bash
npm run test:api
npm run test:ui
npx playwright test tests/ui/home.spec.ts --project=ui
npx playwright test tests/ui/home.spec.ts --project=ui --debug
```

If only API tests fail, installing a browser or changing a UI locator will not help. Look at the request URL, response status, authentication and payload instead.

If the UI test fails, use the Inspector to inspect the locator and the page state at the failing action.

## 2. Open the HTML report and collect a trace

```bash
npx playwright test tests/ui/home.spec.ts --project=ui --trace on
npm run report
```

In this repository, the configuration retains traces and videos on failure and takes screenshots only on failure. The command above explicitly records a trace for the investigated run.

Inspect three things before changing the test:

- The last successful action and the first failing action.
- The DOM state at the failed step, including whether the target exists and is visible.
- Relevant network requests, errors and response status codes.

Treat traces and screenshots as potentially sensitive test artifacts. Do not publish them if they contain credentials, personal information or private application data.

## 3. Replace fixed sleeps with meaningful conditions

A fixed sleep does not establish that the application is ready. This example assumes a page with a Save button and a confirmation message.

```ts
// Fragile:
await page.getByRole('button', { name: 'Save' }).click();
await page.waitForTimeout(3000);
expect(await page.getByText('Saved successfully').isVisible()).toBe(true);

// Prefer:
await page.getByRole('button', { name: 'Save' }).click();
await expect(page.getByText('Saved successfully')).toBeVisible();
```

The second assertion retries until the expected state is reached or its configured timeout expires. Use the actual state that represents success in your application, not an arbitrary time delay.

## 4. Check whether parallelism exposes shared test data

```bash
# Reproduce the same spec several times, serially
npx playwright test tests/ui/home.spec.ts --project=ui --repeat-each=10 --workers=1 --retries=0

# Check whether failures appear when multiple workers run
npx playwright test tests/ui/ --project=ui --repeat-each=5 --workers=4 --retries=0
```

If failures increase with more workers, investigate shared accounts, mutable records, reused files or assumptions about test order. Parallelism is not proof of a race condition; it gives you a useful direction for diagnosis.

Prefer independent test data and isolated state. Do not disable parallel execution permanently to hide a failure unless the affected tests genuinely need a shared resource and cannot safely be isolated.

## 5. Verify the environment before debugging application logic

```bash
node --version
npm --version
npm ci
npm run typecheck
npx playwright --version
npx playwright test --list
```

Use the same lockfile and compatible browser installation in local development and CI. If needed, install Chromium with `npx playwright install chromium`; on a supported Linux CI runner you can use `npx playwright install --with-deps chromium`.

This starter reads `BASE_URL` and `API_URL` from process environment variables. Its default public demo endpoints can change or become unavailable. The `.env.example` file documents the variables; copying it to `.env` does not automatically load it in this starter.

For Bash or zsh, set an environment variable explicitly:

```bash
BASE_URL=https://your-test-environment.example npm run test:ui
```

Replace the example address with your actual test environment and adapt the scenarios to that application.

## 6. Diagnose API failures separately

| Symptom | First thing to inspect |
| --- | --- |
| 401 or 403 | Authentication, token expiry, role permissions |
| 404 | Base URL, route, identifier, environment |
| 429 | Rate limit and repeat/parallel load |
| 5xx | Server response and backend logs |
| 2xx but assertion fails | Contract, content type and expected response fields |

A status code alone does not identify the root cause. Record the request context and response safely, excluding tokens and sensitive data.

## 7. Make CI failures reproducible

Before relying on retries, record the browser, project name, failed test, environment and artifact links. A retry may recover a transient failure; it is not evidence that the underlying problem is fixed.

Use this sequence when reviewing a flaky test:

- [ ] Reproduce the failing test in isolation.
- [ ] Read the failure trace or request response.
- [ ] Check fixture data, session state and environment variables.
- [ ] Compare one-worker and multi-worker results.
- [ ] Replace fragile locators or incorrect waits.
- [ ] Repeat the corrected test with retries disabled.
- [ ] Confirm the relevant suite and CI run pass.

## Further reading

- [Playwright Inspector and debugging](https://playwright.dev/docs/debug)
- [Playwright CLI reference](https://playwright.dev/docs/test-cli)
- [Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer)
- [Playwright + TypeScript framework architecture guide](https://qa-automation-store.web.app/blog/playwright-typescript-framework.html?utm_source=github&utm_medium=referral&utm_campaign=debugging_guide&utm_content=debugging_checklist)

Return to the [free starter repository](../README.en.md) to explore its fixtures, UI/API tests and configuration.
