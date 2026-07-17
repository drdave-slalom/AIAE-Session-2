# Testing Guidelines

All new features must include appropriate tests. Tests should be maintainable, isolated, and follow the conventions below.

---

## Unit Tests

- **Framework**: Jest
- **Purpose**: Test individual functions and React components in isolation.
- **File naming**: `*.test.js` or `*.test.ts`
- **Backend location**: `packages/backend/__tests__/`
- **Frontend location**: `packages/frontend/src/__tests__/`
- Name test files to match what they're testing (e.g., `app.test.js` for testing `app.js`).

---

## Integration Tests

- **Framework**: Jest + Supertest
- **Purpose**: Test backend API endpoints with real HTTP requests.
- **File naming**: `*.test.js` or `*.test.ts`
- **Location**: `packages/backend/__tests__/integration/`
- Name integration test files based on what they test (e.g., `todos-api.test.js` for TODO API endpoints).

---

## End-to-End (E2E) Tests

- **Framework**: Playwright — required, no other E2E framework should be used.
- **Purpose**: Test complete UI workflows through browser automation.
- **File naming**: `*.spec.js` or `*.spec.ts`
- **Location**: `tests/e2e/`
- Name E2E test files based on the user journey they test (e.g., `todo-workflow.spec.js`).
- **Use one browser only** — do not configure multiple browsers in Playwright.
- **Use the Page Object Model (POM) pattern** for all E2E tests to keep selectors and interactions maintainable.
- **Limit E2E tests to 5–8 critical user journeys** — focus on happy paths and key edge cases, not exhaustive coverage.

---

## General Principles

- **All tests must be isolated and independent** — each test sets up its own data and does not rely on other tests running first or in a specific order.
- **Setup and teardown hooks are required** — use `beforeEach`/`afterEach` (or Playwright equivalents) so tests pass reliably on repeated runs.
- Avoid shared mutable state between tests.
- Tests should read clearly and serve as living documentation of intended behavior.

---

## Port Configuration

Always use environment variables with sensible defaults for port configuration so CI/CD workflows can detect ports dynamically.

- **Backend**: `const PORT = process.env.PORT || 3030;`
- **Frontend**: React defaults to port `3000`, overridable via the `PORT` environment variable.
