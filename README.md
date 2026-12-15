# gov.il - Playwright automation (TypeScript)

Home assignment: usability tests for gov.il and an automated login flow to the personal area.

## Setup
```bash
npm install
npx playwright install chromium
```

## Run
```bash
npx playwright test --headed   # recommended: gov.il may block headless browsers
npx playwright test            # headless
npx playwright show-report     # HTML report (traces/screenshots on failure)
```

## Structure
| Path | What |
|---|---|
| `pages/HomePage.ts` | Home page: header, search, navigation, login entry |
| `pages/LoginPage.ts` | Login page: method selection, fields, error message |
| `tests/usability.spec.ts` | Load, navigation, search (valid / nonsense), element sanity, language menu, accessibility basics |
| `tests/login.spec.ts` | Login entry, invalid credentials, empty form validation |

## Design decisions
- **Page Object pattern** keeps selectors in one place.
- **Role/text locators** (`getByRole`, `getByLabel`) instead of CSS classes, which change often on a large public site.
- **Fake credentials only** (override with `FAKE_ID` / `FAKE_PASSWORD`). Real login needs a one-time SMS code, so the tests verify the entry flow and rejection of bad input rather than a successful login.
- **1 worker, 1 retry**, with trace/screenshot/video kept on failure.

## Known limitations
- gov.il is a live third-party site; content and the login provider's UI can change, so selectors may need updating.
- Bot protection may block headless runs: use `--headed`.
- Successful login is intentionally not automated (OTP + real identity).

## AI usage
Written with Claude. I reviewed the code and verified the selectors against the live site.
