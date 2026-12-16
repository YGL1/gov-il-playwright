# gov.il - Playwright automation (TypeScript)

Home assignment: usability tests for gov.il and an automated flow into the personal-area login.

## Setup
```bash
npm install
npx playwright install ffmpeg   # needed for the failure videos
```
Tests run in the locally installed **Google Chrome** (`channel: 'chrome'`), so no browser download is needed (only `ffmpeg`, for video recording).
To use Playwright's bundled Chromium instead, run `npx playwright install chromium` and remove `channel` from `playwright.config.ts`.

## Run
```bash
npx playwright test                   # headless (add --headed to watch the browser)
npx playwright test --grep @smoke     # 5 quick tests
npx playwright test --grep-invert @site-protected   # skip the login flow and identification tests (search can be blocked too)
npx playwright test tests/footer.spec.ts
npx playwright show-report            # HTML report (traces / screenshots / videos on failure)
npm run typecheck
```

## What is tested (31 tests, 1 of them skipped)
Per-test details: see [TEST_PLAN.md](TEST_PLAN.md).

| File | Covers |
|---|---|
| `tests/usability.spec.ts` (8) | Page load, navigation, language menu, search (results, nonsense term), suggested questions, header links, accessibility basics (`lang`, `dir`, skip link, `main`) |
| `tests/home-sections.spec.ts` (7) | Hero search box and suggested questions, stats strip, life-events grid (show more / less), important updates, news carousel (content and next / previous) |
| `tests/footer.spec.ts` (6) | Footer columns and links, `href` sanity, accessibility statement link, safe `target="_blank"` links, social links, back-to-top |
| `tests/login.spec.ts` (2) | Login entry in the header; flow through the personal-area landing page to the government identification system |
| `tests/identification.spec.ts` (8, 1 skipped) | The identification page itself (login.gov.il), nothing submitted: ID + masked password fields, submit disabled while the form is empty, client-side ID validation, alternative methods (quick login, biometric ID, smart card), registration and forgot-password. The wrong-credentials test is written but skipped (`test.fixme`) |

## Structure
| Path | What |
|---|---|
| `pages/HomePage.ts` | Home page: composes the components below and owns the search box |
| `pages/components/` | One class per home page section: header, footer, stats, news carousel, important updates, life events, suggested questions |
| `pages/SearchResultsPage.ts`, `pages/LoginPage.ts`, `pages/IdentificationPage.ts` | Search results, the personal-area landing page and the identification page |
| `fixtures/index.ts` | Custom Playwright fixtures (`homePage`, `loginPage`, `identificationPage`, `searchResults`) and a `page` override that flags site-side blocking |
| `fixtures/blocked.ts` | Detects gov.il's block page / CAPTCHA |
| `locale/he.ts` | Every Hebrew UI text the tests rely on, in one place |

## Design decisions
- **Page Object + components**: locators and actions live in `pages/`, assertions in `tests/`. Each home page section is its own component.
- **Fixtures** give each test a ready page object (dependency injection) instead of repeating `beforeEach` set-up.
- **Role / accessible-name locators** (`getByRole`, ids where the site provides stable ones) instead of CSS classes.
- **No hard-coded dynamic content**: news titles, stat numbers, suggested questions and footer link lists are checked by structure (exists, non-empty, positive number, valid `href`), never by exact text. UI labels the tests need are kept in `locale/he.ts`.
- **Login: never submit.** The flow is `gov.il` -> `my.gov.il` -> `login.gov.il`. A real login needs a real identity (ID, password / SMS / OTP), so the tests follow the flow, then inspect the identification page (fields, disabled submit on an empty form, alternative methods) with long timeouts, because that page is slow. Fake values are typed only to check client-side validation, and are never submitted.
- **Gentle with a live third-party site**: 1 worker. Every test gets a fresh page. The identification page is opened directly by URL, once per test, because isolation and one consistent fixture pattern were preferred over fewer page loads; its tests submit nothing.
- **No CI for the browser tests**: GitHub runners are data-centre IPs outside Israel and gov.il blocks them, so the workflow only runs `npm run typecheck`.

## Known limitations
- gov.il is a live third-party site: content and UI can change, so selectors may need updating.
- **Bot protection**: gov.il blocks automated traffic after repeated runs and serves a "Sorry, you have been blocked" page or a CAPTCHA (it happened during development, headed and headless alike). A test that fails for this reason is tagged `blocked-by-site` in the report and prints a warning. Wait before re-running and prefer running one spec file at a time.
- A successful login is intentionally not automated (real identity + OTP). The wrong-credentials test is skipped, because it would send fake values to the real login system.
- The identification page remembers the user's preferred method: a browser that chose "quick login" before sees a different page (no ID / password fields). Playwright starts with a fresh browser profile and gets the default password page; the `identification` tests assume that.

## AI usage
Written with Claude Code. Selectors were checked against the live site and against a saved copy of the home page's HTML. The exception is the ID-field validation tests, which could not be run yet because of the bot protection.
