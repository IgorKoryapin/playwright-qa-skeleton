# Does sharding always make a Playwright pipeline faster?

> A small, real CI case study and a recipe for a fair comparison. AI assistance was used to organize this write-up; the measurements are from actual GitHub Actions logs.

Five shards are useful when the test suite is large enough. A small suite can spend more time preparing browsers, runners and test data than executing its tests. The fastest test shard is not the same metric as the end-to-end wait for a usable report.

## What was observed

Three successful historical CI runs of the full QA Automation Starter Kit on November 2, 2026 used 5 independent test jobs, 2 workers per job and a final report-merge job. All 11 tests passed in each run. These are consecutive CI runs on different commits related to CI configuration, **not** three controlled repeated measurements of one commit.

| Sample | End-to-end workflow | Span from first test step starting to last test step finishing | Longest individual test step | Sum of all job durations |
|---|---:|---:|---:|---:|
| 1 | 87 s | 17 s | 5 s | 314 s |
| 2 | 95 s | 20 s | 5 s | 347 s |
| 3 | 115 s | 36 s | 5 s | 365 s |

[Aggregated data (CSV)](sharding-observations.csv). Workflow time is creation to completion; individual job times include environment setup; sum of job seconds is runner work, **not** actual billing. The slowest test step lasted five seconds in each sample, while browser installation took 18–36 seconds across jobs. A merge job also ran. The median full workflow time was 95 seconds.

This does not prove that five shards are faster than one. There is no measured single-shard baseline in this data. It does show why quoting only the test runner duration is misleading.

## Reproduce the comparison

Use one commit, equivalent runners, the same browser and lockfile, two workers per job, zero retries, the same test data, and an isolated database per runner if your tests use databases. Run the two configurations separately, alternating order for three repetitions. Do not compare cases if test counts, test identities, or outcomes differ.

Run tests in one job:

```bash
npx playwright test --shard=1/1 --workers=2 --retries=0 --reporter=blob
```

For five jobs, configure a CI matrix with shard indexes 1–5, and use `--shard=<index>/5` in each separate job. Keep the report artifacts from each job and then merge the blob reports:

```bash
npx playwright merge-reports --reporter html ./all-blob-reports
```

Record:

- Full time from workflow start to final report.
- Test-step span and longest test step.
- Sum of actual runner job durations, separately from elapsed time.
- Passed, failed, skipped and flaky tests; verify identical test identities in the merged JSON report.
- Setup times for dependencies, browser and database.
- Median across successful comparable repetitions, along with failures and runner variability.

The speedup is median one-shard time divided by median five-shard time. Do not calculate it until the one-shard run exists. For a small project, start with one job and scale when the team can measure faster feedback without unnecessary infrastructure.

Official reference: [Playwright sharding](https://playwright.dev/docs/test-sharding).

## Try a free example

This MIT-licensed repository is a small example of separate UI and API projects using fixtures and TypeScript. It is not the same 11-test suite used in the measurements.

```bash
git clone https://github.com/IgorKoryapin/playwright-qa-skeleton.git
cd playwright-qa-skeleton
npm ci
npm run test:api
npx playwright install chromium
npm run test:ui
```

If you want the complete project including PostgreSQL, Docker Compose, GitHub Actions sharding and merged reports, see the [QA Automation Starter Kit](https://qa-automation-store.web.app/?utm_source=github&utm_medium=referral&utm_campaign=qa_kit_sharding&utm_content=benchmark_guide). The full kit is a separate paid product; no purchase is needed to try the free repository.
