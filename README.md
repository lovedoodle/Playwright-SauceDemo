# Saucedemo Playwright Automation Demo

End-to-end test suite for [saucedemo.com](https://www.saucedemo.com) built with
Playwright + TypeScript, using the Page Object Model.

## Structure

```
tests/
  pages/        Page Object classes (Login, Inventory, Cart, Checkout)
  fixtures/      Test data + custom Playwright fixtures (auto-login)
  specs/         Test suites
    login.spec.ts
    inventory.spec.ts
    cart.spec.ts
    checkout.spec.ts
    visual.spec.ts   (visual regression demo, includes one intentional
                       expected-failure test to prove the check works)
playwright.config.ts
.github/workflows/playwright.yml   CI pipeline
```

## Setup

```bash
npm install
npx playwright install --with-deps
```

## Run tests

```bash
npm test                 # headless, all browsers
npm run test:headed      # see the browser
npm run test:ui          # Playwright's interactive UI mode
npm run test:chromium    # single browser, faster iteration
npm run test:debug       # step through with the inspector
```

## View the report

```bash
npm run report
```

Opens the HTML report with traces, screenshots, and video for any failures.

## Visual regression baseline

The first run of `visual.spec.ts` has no baseline image yet. Generate one with:

```bash
npx playwright test visual.spec.ts --update-snapshots
```

Note: the `visual_user inventory page diverges from baseline` test is
intentionally expected to fail (`test.fail()`) — it demonstrates that the
visual check actually catches Saucedemo's built-in broken-image bug rather
than passing silently.

## Test users (all use password `secret_sauce`)

| Username                  | Behavior                          |
|----------------------------|------------------------------------|
| `standard_user`            | Normal, fully working flow        |
| `locked_out_user`          | Blocked at login with an error    |
| `problem_user`             | UI/interaction bugs                |
| `performance_glitch_user`  | Artificial slowness               |
| `error_user`                | Checkout-related errors           |
| `visual_user`               | Scrambled product images          |

## CI

`.github/workflows/playwright.yml` runs the full suite on every push/PR to
`main` and uploads the HTML report as a build artifact.
