# Playwright TypeScript QA automation starter template (free)

[Русская документация](README.md)

A small, MIT-licensed Playwright + TypeScript project for manual testers transitioning into automation and QA engineers building their first test framework. Explore real UI and REST API test suites, reusable Page Objects, fixtures, and HTML reports without starting from an empty folder.

This repository is the free edition. Use it independently for learning or adapt it to your project.

## Feedback: QA Skeleton pilot

Try installing dependencies and running the API suite (no browser required); UI tests are optional. Share your experience in the [feedback thread](https://github.com/IgorKoryapin/playwright-qa-skeleton/issues/2). Failed setup is useful too: feedback helps improve documentation and code. The thread explains the first 10 participant pilot.

## Quick start

Requirements: Node.js 22.20+ and npm 10+.

```bash
git clone https://github.com/IgorKoryapin/playwright-qa-skeleton.git
cd playwright-qa-skeleton
npm ci
npm run test:api
```

Optional: try the UI suite by installing Chromium separately:

```bash
npx playwright install chromium
npm run test:ui
```

The API suite does not require a browser. The example suites use public demo endpoints by default and depend on their availability. Set `BASE_URL` and `API_URL` to target your application; see `.env.example`. Adapt the test scenarios before running against your own product.

## Project structure

```
playwright.config.ts
tsconfig.json
pages/
fixtures/
helpers/
tests/
  ui/
  api/
```

- UI smoke tests using Chromium.
- API tests using Playwright's request context.
- Separate UI and API projects, Page Objects, reusable fixtures and an API client.
- Strict TypeScript checks: `npm run typecheck`.
- HTML test report: `npm run report`.

The exact dependency versions are tracked in `package.json` and `package-lock.json`. Use `npm ci` for reproducible installs.

## Free skeleton vs full QA Automation Starter Kit

| Capability | Free skeleton | Full kit |
| --- | --- | --- |
| Playwright + TypeScript structure | Included | Included |
| UI and API examples | Included | Included |
| Page Objects and fixtures | Included | Included |
| PostgreSQL / database test layer | Not included | Included |
| Docker Compose for a local database | Not included | Included |
| GitHub Actions with 5 shards and merged HTML report | Not included | Included |
| Russian / English setup and usage guides | Basic repository documentation | Included |
| 30 QA automation AI prompts | Not included | Included |

Choose the free skeleton if you want to explore the basics. If your project also needs database testing, local infrastructure and a CI workflow, see the paid kit's current contents, requirements and price before purchasing.

**[Explore the full QA Automation Starter Kit](https://qa-automation-store.web.app/en/?utm_source=github&utm_medium=referral&utm_campaign=launch_2026_12&utm_content=readme_en_comparison)**

## Free learning resource

[Playwright sharding: measured CI case study and comparison recipe](docs/sharding-benchmark.md) — three historical successful runs, CSV data, and limitations.


[Debugging flaky Playwright tests: practical checklist](docs/playwright-debugging-checklist.md) — trace analysis, repeat runs, environment checks and CI troubleshooting.

[How to build a Playwright TypeScript test framework](https://qa-automation-store.web.app/blog/playwright-typescript-framework.html?utm_source=github&utm_medium=referral&utm_campaign=launch_2026_12&utm_content=readme_en_guide) — a practical architecture guide covering Page Objects, fixtures, API tests, database checks and CI.

## License

MIT — see [LICENSE](LICENSE).
