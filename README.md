# Playwright + Cucumber BDD Test Automation Demo

![Tests](https://github.com/<your-github-username>/playwright-cucumber-demo/actions/workflows/tests.yml/badge.svg)

An end-to-end test automation framework built with **Playwright**, **TypeScript** and **Cucumber (Gherkin / BDD)**.
It covers both **UI tests** on a demo web shop and **REST API tests** on a demo booking service, with
**Allure** reporting and **CI pipelines** for GitHub Actions and Jenkins.

| Layer | Application under test |
|-------|------------------------|
| UI    | [Sauce Demo](https://www.saucedemo.com), a public demo e-commerce site |
| API   | [Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html), a public demo booking API |

## Tech stack

- **Playwright** (browser automation, API request context, auto-waiting assertions)
- **TypeScript**
- **Cucumber.js** with **Gherkin** feature files (BDD)
- **Page Object Model** for UI tests, an **API client** layer for API tests
- **Allure Report** + Cucumber HTML/JSON reports
- **GitHub Actions** and **Jenkins** pipelines

## What is tested

**UI (`@ui`)** - 12 scenarios
- Login: valid login, locked user, wrong password, empty fields (Scenario Outline)
- Product list: sorting by price and by name
- Cart: add and remove products, cart badge, cart contents
- Checkout: full end-to-end order (`@e2e`) and form validation

**API (`@api`)** - 5 scenarios
- Create, read, update and delete a booking (CRUD)
- Token-based authentication: update with a token succeeds, update without a token returns 403
- Response checks: status codes, response body fields, date format and logic

## Project structure

```
features/
  ui/            login, products, checkout .feature files
  api/           booking .feature file
src/
  pages/         Page Objects (LoginPage, InventoryPage, CartPage, CheckoutPage)
  api/           BookingClient and test data builder
  steps/         Step definitions
  support/       World (scenario state), hooks, config
.github/workflows/tests.yml   GitHub Actions pipeline
Jenkinsfile                   Jenkins pipeline with tag parameter
cucumber.js                   Cucumber configuration and reporters
```

## Getting started

Requirements: Node.js 20+ (and Java, only for opening the Allure report locally).

```bash
npm install
npx playwright install chromium
```

## Running tests

```bash
npm test              # all scenarios
npm run test:ui       # UI only
npm run test:api      # API only
npm run test:smoke    # smoke suite
npm run test:e2e      # end-to-end order flow
HEADLESS=false npm run test:ui   # watch the browser
```

## Reports

- Cucumber HTML report: `reports/cucumber-report.html`
- Allure report: `npm run report`
- On failure, a full-page screenshot (UI) or the last response body (API) is attached to the report.

## Design notes

- **Fresh state per scenario:** each scenario gets its own browser context and API context, so tests are independent and can be run in any order.
- **Lazy browser start:** the browser is launched only when a UI scenario runs, so API-only runs are fast.
- **Configuration by environment variables:** base URLs and credentials can be changed without touching the code (see `src/support/config.ts`).
- **Stable locators:** UI tests use `data-test` attributes and accessible roles instead of fragile CSS paths.
- **Retries in CI only:** failed scenarios are retried once in CI to reduce noise from network flakiness.

## Author

**Belemir Eda Çolak** - Software Test Engineer
[LinkedIn](https://linkedin.com/in/belemir-eda-colak)
