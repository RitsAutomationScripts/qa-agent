# Code Review

## Scope

Reviewed the current working-tree change in `readme.md` and the Playwright login test, page object, fixture, project configuration, and related scenario artifacts.

## Findings

### [P2] First-time setup uses `set-url` before an origin exists

`readme.md` documents `git init` followed by `git remote set-url origin ...`. On a fresh repository, `git init` does not create an `origin`, so `set-url` fails with “No such remote 'origin'” and the documented first-time push cannot proceed.

**Suggestion:** Document `git remote add origin <repository-url>` for initial setup, or explicitly handle the case where `origin` already exists.

### [P2] Automated coverage only exercises the login-page controls scenario

`tests/tc-001-login-page.spec.ts` verifies control visibility only. The project also contains scenarios for successful/failed login, required fields, password masking, reset-password navigation, Enter submission, and unauthorized dashboard access, but none of those behaviors currently have automated coverage. This leaves most of the login requirements unverified by the Playwright suite.

**Suggestion:** Add focused automated tests for the remaining in-scope scenarios, or clarify that automation is intentionally limited to TC-001 for now.

### [P2] Forgot-password assertion does not verify that the control is a link

`tests/pages/login.page.ts` locates the forgot-password control with `getByText`, and the test only checks visibility. Static text with the same wording would satisfy this assertion even if the expected navigable link were missing.

**Suggestion:** Locate it by link role and assert the reset-password destination when covering the navigation scenario.

## Validation

- Reviewed the current diff and relevant Playwright configuration, fixtures, and scenario artifacts.
- Did not execute browser tests as this was a code review; no source code was changed.
