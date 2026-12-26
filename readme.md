# QA Agent · OrangeHRM login

A Playwright and TypeScript example that follows a login story from manual test design through browser automation and review.

## Run the tests

Use Node.js LTS and Git. The tests need network access to the OrangeHRM demo. Run these commands from the directory where you keep your projects.

```sh
git clone https://github.com/RitsAutomationScripts/qa-agent.git
cd qa-agent
npm ci
npx playwright install chromium
npx playwright test --project=chromium
```

Already cloned the repository? Start with `npm ci` in its root. To run just the successful login scenario, use `npx playwright test tests/pos-001-successful-login.spec.ts --project=chromium`.

## What the tests prove

| Scenario | Assertions |
| --- | --- |
| [TC-001 · Login controls](tests/tc-001-login-page.spec.ts) | Username, password, login button and password recovery text are visible. |
| [POS-001 · Successful login](tests/pos-001-successful-login.spec.ts) | After sign-in, the URL matches the dashboard route and the Dashboard heading is visible. |

**Review example:** If the password recovery control became plain text, TC-001 could still pass. A separate navigation test should activate the control and verify the reset form. See the [review notes](artifacts/review.md).

## How the workflow fits together

1. The [agent instructions](.github/agents) describe how to read a Confluence story, draft manual cases, generate Playwright tests and review changes. The automation agent can use [Playwright MCP](https://playwright.dev/docs/getting-started-mcp) for browser interaction.
2. [Fixtures](tests/fixtures) prepare the page objects. [Page objects](tests/pages) keep locators out of the scenarios.
3. [GitHub Actions](.github/workflows/playwright.yml) runs the suite on pushes and pull requests targeting main or master. Download the playwright-report artifact from the workflow run to inspect failures.

## Run all three browsers

From the repository root, install the configured browsers and their system dependencies, then run the suite.

```sh
npx playwright install --with-deps
npx playwright test
npx playwright show-report
```

The [Playwright configuration](playwright.config.ts) defines Chromium, Firefox and WebKit. If login fails across all three, check the demo site's availability and credentials before changing a locator.
