# gov.il - Playwright automation (TypeScript)

Home assignment: usability tests for gov.il and an automated flow into the personal-area login.

## Setup
```bash
npm install
```
Tests run in the locally installed **Google Chrome** (`channel: 'chrome'`), so no browser download is needed.
To use Playwright's bundled Chromium instead, run `npx playwright install chromium` and remove `channel` from `playwright.config.ts`.

## Run
```bash
npx playwright test --headed          # recommended: gov.il may block headless browsers
npx playwright test --grep @smoke     # 4 quick tests
npx playwright test tests/footer.spec.ts
npx playwright show-report            # HTML report (traces / screenshots / videos on failure)
npm run typecheck
```

## What is tested (29 tests)
Per-test details: see [TEST_PLAN.md](TEST_PLAN.md).

| File | Covers |
|---|---|
| `tests/usability.spec.ts` (9) | Page load, navigation, language menu, search (navigation, results, nonsense term), suggested questions, header links, accessibility basics (`lang`, `dir`, skip link, `main`) |
| `tests/home-sections.spec.ts` (7) | Hero search box and suggested questions, stats strip, life-events grid (show more / less), important updates, news carousel (content and next / previous) |
| `tests/footer.spec.ts` (6) | Footer columns and links, `href` sanity, accessibility statement link, safe `target="_blank"` links, social links, back-to-top |
| `tests/login.spec.ts` (3) | Login entry in the header, personal-area landing page, redirect to the government identification system |
| `tests/identification.spec.ts` (4) | The identification page itself (login.gov.il), look only: heading, ID + masked password fields, submit disabled while the form is empty, alternative methods (quick login, biometric ID, smart card), registration and forgot-password |

## Structure
| Path | What |
|---|---|
| `pages/HomePage.ts` | Home page: composes the components below and owns the search box |
| `pages/components/` | One class per home page section: header, footer, stats, news carousel, important updates, life events, suggested questions |
| `pages/SearchResultsPage.ts`, `pages/LoginPage.ts`, `pages/IdentificationPage.ts` | Search results, the personal-area landing page and the identification page |
| `fixtures/index.ts` | Custom Playwright fixtures (`homePage`, `loginPage`, `searchResults`) and a `page` override that flags site-side blocking |
| `fixtures/sharedHome.ts` | Opens the home page once per spec file (see decisions below) |
| `fixtures/blocked.ts` | Detects gov.il's "you have been blocked" page |
| `locale/he.ts` | Every Hebrew UI text the tests rely on, in one place |

## Design decisions
- **Page Object + components**: locators and actions live in `pages/`, assertions in `tests/`. Each home page section is its own component.
- **Fixtures** give each test a ready page object (dependency injection) instead of repeating `beforeEach` set-up.
- **Role / accessible-name locators** (`getByRole`, ids where the site provides stable ones) instead of CSS classes.
- **No hard-coded dynamic content**: news titles, stat numbers, suggested questions and footer link lists are checked by structure (exists, non-empty, positive number, valid `href`), never by exact text. UI labels the tests need are kept in `locale/he.ts`.
- **Login: look, never type.** The flow is `gov.il` -> `my.gov.il` -> `login.gov.il`. A real login needs a real identity (ID, password / SMS / OTP), so the tests follow the flow, then inspect the identification page (fields, disabled submit on an empty form, alternative methods) with long timeouts, because that page is slow. No credentials are typed anywhere, even fake ones.
- **Gentle with a live third-party site**: 1 worker, and the read-only section and footer specs share one page load per file (`fixtures/sharedHome.ts`) instead of reloading the site for every test. This trades some test isolation for far fewer requests; tests that click things restore the state afterwards.
- **No CI for the browser tests**: GitHub runners are data-centre IPs outside Israel and gov.il blocks them, so the workflow only runs `npm run typecheck`.

## Known limitations
- gov.il is a live third-party site: content and UI can change, so selectors may need updating.
- **Bot protection**: gov.il blocks automated traffic after repeated runs and serves a "Sorry, you have been blocked" page (it happened during development, mostly on the search results page). A test that fails for this reason is tagged `blocked-by-site` in the report and prints a warning. Wait before re-running, use `--headed`, and prefer running one spec file at a time.
- Successful login and wrong-credentials scenarios are intentionally not automated (real identity + OTP).
- The identification page remembers the user's preferred method: a browser that chose "quick login" before sees a different page (no ID / password fields). Playwright starts with a fresh browser profile and gets the default password page; the `identification` tests assume that.

## AI usage
Written with Claude Code. Selectors were checked against the live site and against a saved copy of the home page's HTML.
