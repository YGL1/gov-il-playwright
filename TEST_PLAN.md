# Test plan

What each test is meant to verify (31 tests in 5 files, 1 of them skipped). Multi-step tests also show their flow.
Tests tagged `@site-protected` (the login flow and the identification page) are often blocked by gov.il's bot protection; run the rest with `npm run test:stable` (the two search tests are not tagged, but can be blocked too). The ID-field validation tests in `identification.spec.ts` were written from the page's behavior but could not be run yet because of these blocks.
Content that changes over time (news, stat numbers, suggested questions, footer link lists) is checked by structure, never by exact text.

## `tests/usability.spec.ts` - general usability (8)
| Test | Verifies |
|---|---|
| home page loads *(smoke)* | Title, URL, header, search box and footer are present |
| navigation: government offices | Flow: home -> click "government offices" in the header. The offices page opens (`/departments`) and has a heading |
| language menu | Opening the language menu offers English, linking to `/en/` |
| search: known term *(smoke)* | Flow: search a common term. The URL contains `Search?query=`, and the results page shows a "results found" summary and a link containing the term |
| search: nonsense term | A term with no matches still navigates to the search page and the header is shown |
| suggested question | Flow: click the first suggested question. It either lands in the search box or opens the search results |
| header links | The first visible header links are enabled and have a real `href` (not empty, not `#`) |
| accessibility basics | `lang="he"`, `dir="rtl"`, the skip-to-content link and the `main` landmark exist |

## `tests/home-sections.spec.ts` - home page sections (7)
| Test | Verifies |
|---|---|
| hero *(smoke)* | The search box is visible and editable, and at least one suggested question is shown |
| stats | Every statistic is a positive number with a non-empty label |
| life events: show more / less | Flow: click "show more" -> more cards, `aria-expanded` and the button name flip; click again -> back to the original state |
| life events: cards | Every visible card has a title and a valid link |
| important updates | The section heading is shown and every card has a title and a link |
| news: cards | Each of the first 4 cards has a date (`dd/mm/yy`), a title and a link |
| news: carousel | Flow: click next -> the visible cards change; click previous -> the original cards are back |

## `tests/footer.spec.ts` - footer (6)
| Test | Verifies |
|---|---|
| titled columns | The footer has several columns with non-empty headings and links |
| link hrefs | Every column link has text and a real `href` |
| accessibility statement | The legally required accessibility statement is linked (found by URL, not text) |
| new-tab links | Links in the footer and life-events section that open a new tab carry `rel="noopener"` / `noreferrer` |
| social links | Every social link has an accessible title. Links with an empty `href` are reported as a finding, not failed |
| back to top | The back-to-top button exists |

## `tests/login.spec.ts` - personal-area entry flow (2)
Flow: `gov.il` -> `my.gov.il` -> `login.gov.il`. Nothing is typed anywhere.

| Test | Verifies |
|---|---|
| login entry *(smoke)* | The header has a login link that points to `my.gov.il` |
| login flow | Flow: click the login link -> the personal-area page opens with its heading and an enabled "identify and enter" button -> click it. The browser reaches `login.gov.il` and the page title is the identification system's. The test stops here |

## `tests/identification.spec.ts` - identification page, look only (8, 1 skipped)
The page (`login.gov.il`) is opened by the `identificationPage` fixture, directly by URL for each test, with long timeouts because it is slow (the login flow itself is covered above). Fields are typed into for validation only; nothing is submitted.

| Test | Verifies |
|---|---|
| password form *(smoke)* | The ID field is required, the password field is masked (`type=password`), and the submit button is **disabled while the form is empty** |
| ID field digits only | Letters and symbols are not accepted in the ID field (typed, nothing submitted) |
| ID too short | An 8-digit ID shows "too short, an ID has 9 digits" when the field is left |
| ID check digit | A 9-digit ID with a wrong check digit shows "ID number is not valid" |
| submit enabling | With a password, the submit button is enabled only for a 9-digit ID, and goes back to disabled when a digit is deleted |
| alternative methods | Quick login, biometric ID and smart card are offered |
| registration and recovery | The registration button and the forgot-password link are offered |

## Not covered, on purpose
- A successful login: it needs a real identity and an SMS / OTP code.
- Wrong credentials: written as a skipped test (`test.fixme` in `identification.spec.ts`), because it sends fake values to the real login system.
- Following every footer or news link: that would be many requests to a live site that blocks automated traffic.

## What we would test with a test environment (not possible on live gov.il)
A successful login and the OTP step (SMS, email, voice call) need a real identity and a system we control. In a test environment with a test user we would cover:
- **Channel choice:** SMS, email and voice call are offered, and each one can be selected and sends a code.
- **Delivery:** the code arrives on each channel, in reasonable time and the right format. SMS via a test number with an API inbox, email via a test mailbox, voice by checking the provider's call log or webhook.
- **Wrong code:** an error message, and a limit on attempts.
- **Expiry and reuse:** an expired code is rejected, and a used code cannot be used twice.
- **Resend:** the countdown timer works, and resend requests are limited.
- **Security:** brute-force protection, and one user's code does not work for another.
- Most of this logic is best tested at the API level, with a few short UI tests for the screens.
