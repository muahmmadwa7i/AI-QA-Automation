# AI-QA-Automation

A QA automation framework built with [Playwright](https://playwright.dev) and TypeScript. It covers UI tests across browsers and API tests, uses the Page Object Model, and runs in CI with GitHub Actions.

The sample tests run against public demo apps:
- UI: [saucedemo.com](https://www.saucedemo.com)
- API: [jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com)

Point `BASE_URL` / `API_BASE_URL` at your own application and replace the sample pages and tests.

## Project structure

```
├── .github/workflows/playwright.yml   # CI: runs each project in parallel, uploads reports
├── src/
│   ├── pages/        # Page Objects (BasePage, LoginPage, InventoryPage, CartPage, CheckoutPage)
│   ├── fixtures/     # Custom test fixtures (page objects, logged-in state)
│   ├── data/         # Test data (users, products, customers)
│   └── utils/        # Helpers
├── tests/
│   ├── ui/           # Browser tests (*.spec.ts)
│   └── api/          # API tests (*.api.spec.ts)
├── playwright.config.ts
├── .env.example
└── tsconfig.json
```

## Getting started

Requirements: Node.js 18 or later.

```bash
npm install
npx playwright install        # download browsers
cp .env.example .env          # optional: override URLs / credentials
npm test
```

## Running tests

| Command | What it runs |
|---|---|
| `npm test` | Everything (all browsers + API) |
| `npm run test:chromium` | UI tests in Chromium only |
| `npm run test:ui` | UI tests in Chromium, Firefox, WebKit |
| `npm run test:api` | API tests only |
| `npm run test:smoke` | Tests tagged `@smoke` |
| `npm run test:regression` | Tests tagged `@regression` |
| `npm run test:headed` | Chromium with a visible browser |
| `npm run test:debug` | Step through with the Playwright Inspector |
| `npm run test:uimode` | Playwright UI mode (watch + time travel) |
| `npm run report` | Open the last HTML report |
| `npm run codegen` | Record a new test with codegen |
| `npm run typecheck` | TypeScript type check |

Run a single file or test:

```bash
npx playwright test tests/ui/login.spec.ts
npx playwright test -g "locked out"
```

### Environments

`playwright.config.ts` loads `.env` by default. Set `ENV` to load another file:

```bash
ENV=staging npm test     # loads .env.staging
```

## Conventions

- **Locators**: prefer `getByRole`, `getByLabel` and `getByTestId`. The test id attribute is set to `data-test` in the config. Change it to match your app.
- **Page Objects**: one class per page in `src/pages`, extending `BasePage`. Keep assertions in tests, not page objects.
- **Fixtures**: page objects are injected through `src/fixtures/fixtures.ts`. Import `test` and `expect` from there in UI tests.
- **Tags**: add `@smoke`, `@regression` or `@mobile` to test titles. `@mobile` tests also run in the `mobile-chrome` project.
- **Secrets**: never commit `.env`. Use GitHub Actions secrets in CI.

## Reports and debugging

- HTML report: `playwright-report/` (`npm run report`)
- JUnit XML: `test-results/junit.xml` (for CI dashboards)
- Failed tests keep a trace, screenshot and video in `test-results/`. Open a trace with `npx playwright show-trace <path-to-trace.zip>`.

## CI

`.github/workflows/playwright.yml` runs on every push and pull request to `main`. Each project (chromium, firefox, webkit, api) runs as a separate job. The HTML report is uploaded as a build artifact.
