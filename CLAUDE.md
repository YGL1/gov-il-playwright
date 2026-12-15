# Project rules
- Playwright + TypeScript. Page Object pattern: locators and actions in `pages/`, assertions in `tests/`.
- Target: https://www.gov.il (Hebrew, RTL). Prefer role/text locators over CSS classes.
- Never use real credentials. Login tests use fake values and stop before any SMS/OTP step.
- Be gentle with the site: 1 worker, no loops hammering pages.
- Run: `npx playwright test --headed`; typecheck: `npm run typecheck`.
