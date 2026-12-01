# playwright-qa-skeleton

A small, opinionated starting point for Playwright + TypeScript test automation.
UI and API suites live in separate folders, Page Objects exist only for reused
behavior, and fixtures own their setup — so the project stays readable as tests
grow. No magic, no "framework to learn": it runs locally with two commands and
is meant to be a clean base you grow into your own project.

## Why it looks like this

Three decisions keep it maintainable over time:

1. **UI and API suites are split by folder** (`tests/ui`, `tests/api`). They
   fail for different reasons and should be diagnosable separately.
2. **Page Objects only for reused behavior.** A selector used once stays in the
   test; a selector used across tests moves to a page object.
3. **Fixtures own setup.** A test that receives `homePage` or `api` is
   guaranteed a ready state — no `beforeEach` ordering to reason about.

## Quick start

```bash
# replace with your repo URL
git clone https://github.com/<your-username>/playwright-qa-skeleton.git
cd playwright-qa-skeleton
npm install
npx playwright install chromium
```

Run the suites:

```bash
npm run test:api    # no browser needed — hits a public REST API
npm run test:ui     # needs Chromium — checks playwright.dev
npm run test        # both
npm run typecheck   # strict tsc, no unused locals
```

The API suite works without a browser, so it's a fast way to smoke-test the
setup before installing Chromium.

## Structure

```
.
├── playwright.config.ts      # two projects: ui + api
├── tsconfig.json             # strict TypeScript
├── pages/
│   ├── BasePage.ts           # shared navigation / waiting rules
│   └── PlaywrightHomePage.ts # selectors for playwright.dev
├── fixtures/
│   ├── test.ts               # UI fixture
│   └── api.ts                # API fixture (no browser)
├── helpers/
│   └── apiClient.ts          # thin wrapper over APIRequestContext
└── tests/
    ├── ui/home.spec.ts       # smoke tests
    └── api/posts.spec.ts     # contract tests
```

`BASE_URL` and `API_URL` default to public sites, so the tests run
out-of-the-box. Override them with environment variables to point the suites at
your own app and API.

## What's deliberately not here

No database layer, no CI sharding, no multi-language docs, no AI prompts. This
is a starter, not the whole kitchen.

If you want the full project — Docker Compose for PostgreSQL, GitHub Actions
across 5 shards with a merged HTML report, RU/EN documentation, and 30 AI
prompts for typical QA tasks — it's packaged as a one-time digital product:

👉 **QA Automation Starter Kit** — <https://qa-automation-store.web.app/en/?utm_source=github&utm_medium=referral&utm_campaign=launch_2026_12&utm_content=repo_readme>

## License

MIT — see [LICENSE](LICENSE).
