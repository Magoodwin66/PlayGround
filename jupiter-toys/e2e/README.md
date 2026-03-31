# Jupiter Toys E2E

Playwright + TypeScript end-to-end automation project for the Jupiter Toys demo site.

## Structure

```text
jupiter-toys/e2e
|-- package.json
|-- playwright.config.ts
|-- README.md
|-- TEST_COVERAGE.md
|-- tsconfig.json
|-- pages
|   |-- BasePage.ts
|   |-- CartPage.ts
|   |-- CheckoutPage.ts
|   |-- ContactPage.ts
|   |-- HomePage.ts
|   `-- ShopPage.ts
|-- test
|   |-- contact.spec.ts
|   |-- home.spec.ts
|   `-- purchase.spec.ts
`-- utils
    `-- testConfig.ts
```

## Setup

1. Open a terminal in `C:\Users\mgoodwin\PlayGround\jupiter-toys\e2e`.
2. Install dependencies:

```powershell
npm install
```

3. Install Playwright browsers:

```powershell
npx playwright install
```

## Run tests

Run the full cross-browser suite:

```powershell
npm run test
```

Other useful commands:

```powershell
npm run test:headed
npm run test:debug
npm run test:ui
npm run typecheck
```

## Test suites

- `home.spec.ts`
  - Validates the Jupiter Toys home page title.
- `purchase.spec.ts`
  - Covers cart pricing, checkout required-field validation, and successful order submission.
- `contact.spec.ts`
  - Covers contact form presence, required-field validation, invalid email handling, long-input edge cases, telephone validation, large message submission, label association checks, duplicate submit behavior, and successful feedback submission.
- `eaapp-users.spec.ts`
  - Covers EA App user management including login, add employee, search employee, delete employee, full lifecycle, and table row validation.

## Page Object Model

- `BasePage.ts`
  - Shared navigation and common page helpers.
- `HomePage.ts`
  - Home page navigation and title validation.
- `ShopPage.ts`
  - Shop browsing, add-to-cart actions, and cart navigation.
- `CartPage.ts`
  - Cart row validation, totals, and checkout navigation.
- `CheckoutPage.ts`
  - Checkout form completion, validation, and success confirmation.
- `ContactPage.ts`
  - Contact form interactions, validation handling, success flow, and accessibility checks.

## What is included

- Playwright test runner
- TypeScript configuration
- Page Object Model structure
- Reusable page classes for home, shop, cart, checkout, and contact
- Cross-browser execution on Chromium, Firefox, and WebKit
- Home page smoke coverage
- Purchase workflow coverage
- Contact form workflow and validation coverage
- Screenshot and trace artifact capture for key contact scenarios
- Shared test data in `utils/testConfig.ts`
- Test suite summary in `TEST_COVERAGE.md`

## Notes

- Run all tests with `npm run test`.
- Run a single spec with `npx playwright test test/<spec-name>.ts`.
- The contact form submit flow is simulated client-side by the application, so a true network-failure submit test is documented but intentionally skipped.
