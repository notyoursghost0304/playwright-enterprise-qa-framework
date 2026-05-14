# Playwright Enterprise QA Framework

Modern TypeScript QA automation framework built around Playwright Test.

## What It Demonstrates

- Page object model.
- UI and API tests.
- Local deterministic demo app.
- HTML reports, traces, screenshots, and video-on-failure settings.
- GitHub Actions workflow.
- Test data separation.

## Run Locally

```powershell
npm install
npm test
```

## Useful Commands

```powershell
npm run test:ui
npm run test:api
npm run report
```

## Portfolio Talking Points

- Tests use role-based locators instead of brittle CSS selectors.
- The framework separates page behavior from assertions.
- API and UI checks run in the same Playwright pipeline.
- The app server is local, so CI is stable and repeatable.
