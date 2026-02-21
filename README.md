# playwright_test

Playwright + TypeScript automation framework starter for **https://www.saucedemo.com**.

This repo demonstrates a pragmatic “senior automation” setup:
- Page Object Model (POM)
- fixtures-based dependency injection
- test-data layer
- global auth via `storageState`
- lint/format + CI pipeline

## Requirements

- Node.js 18+ (CI uses Node 22)

## Quick start

```bash
npm install
npm run pw:install
cp .env.example .env  # optional
npm test
```

## Project structure

- `playwright.config.ts` – runner config (projects, reporter, `storageState`, etc.)
- `tests/global-setup.ts` – logs in once and writes `storageState/sauce.json`
- `tests/fixtures/saucedemo.fixture.ts` – fixtures (DI) that provide ready-to-use POM instances
- `src/pages/saucedemo/*` – POM classes
- `src/test-data/*` – users/items/constants
- `tests/saucedemo.spec.ts` – example test using fixtures + test-data

## Common commands

Run all tests:
```bash
npm test
```

Run only smoke/regression (tags are in the test title):
```bash
npm run test:smoke
npm run test:regression
```

UI / selector picking:
```bash
npm run test:ui
npm run test:debug -- tests/saucedemo.spec.ts
npx playwright codegen https://www.saucedemo.com
```

Quality:
```bash
npm run lint
npm run format
```

## Environment variables

Create `.env` (optional) from `.env.example`.

- `SAUCE_BASE_URL` (default: `https://www.saucedemo.com`)
- `SAUCE_USER` (default: `standard_user`)
- `SAUCE_PASS` (default: `secret_sauce`)
- `PW_SLOWMO` (default: `0`)

## Notes

- WebKit is currently commented out in `playwright.config.ts` due to instability on this Linux host.
  You can re-enable it later or run WebKit in Docker.

## ReportPortal (optional)

This repo supports reporting to ReportPortal via `@reportportal/agent-js-playwright`.

1) Set env vars (for example via `.env`):
- `RP_ENDPOINT` (example: `https://your-reportportal.example/api/v2`)
- `RP_API_KEY`
- `RP_PROJECT`
- `RP_LAUNCH` (optional)

2) Run tests:
```bash
npm test
```

If `RP_*` variables are not set, tests run normally and only generate the local HTML report.

## CI

GitHub Actions workflow: `.github/workflows/tests.yml`.
It uploads `playwright-report/` as an artifact on every run.
