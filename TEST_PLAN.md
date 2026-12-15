# Test plan

What each test is meant to verify (28 tests, 5 files). Multi-step tests also show their flow.
Content that changes over time (news, stat numbers, suggested questions, footer link lists) is checked by structure, never by exact text.

## `tests/usability.spec.ts` - general usability (8)
| Test | Verifies |
|---|---|
| home page loads *(smoke)* | Title, URL, header, search box and footer are present |
| navigation: government offices | Flow: home -> click "government offices" in the header. The offices page opens (`/departments`) and has a heading |
| language menu | Opening the language menu offers English, linking to `/en/` |
| search: known term *(smoke)* | Flow: search a common term. The URL becomes `/he/Search?query=<term>`, and the results page shows a "results found" summary and a link containing the term |
| search: nonsense term | A term with no matches still navigates to the search page, the page renders normally |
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
| news: cards | Each card has a date (`dd/mm/yy`), a title and a link |
| news: carousel | Flow: click next -> the visible cards change; click previous -> the original cards are back |

## `tests/footer.spec.ts` - footer (6)
| Test | Verifies |
|---|---|
| titled columns | The footer has several columns with non-empty headings and links |
| link hrefs | Every column link has text and a real `href` |
| accessibility statement | The legally required accessibility statement is linked (found by URL, not text) |
| new-tab links | Links that open a new tab carry `rel="noopener"` / `noreferrer` |
| social links | Every social link has an accessible title. Links with an empty `href` are reported as a finding, not failed |
| back to top | The back-to-top button exists |

## `tests/login.spec.ts` - personal-area entry flow (2)
Flow: `gov.il` -> `my.gov.il` -> `login.gov.il`. Nothing is typed anywhere.

| Test | Verifies |
|---|---|
| login entry *(smoke)* | The header has a login link that points to `my.gov.il` |
| login flow | Flow: click the login link -> the personal-area page opens with its heading and an enabled "identify and enter" button -> click it. The browser reaches `login.gov.il` and the page title is the identification system's. The test stops here |

## `tests/identification.spec.ts` - identification page, look only (5)
The page (`login.gov.il`) is reached once per file through the three pages above, with long timeouts because it is slow. Fields are typed into for validation only; nothing is submitted.

| Test | Verifies |
|---|---|
| password form *(smoke)* | The ID field is required, the password field is masked (`type=password`), and the submit button is **disabled while the form is empty** |
| ID field digits only | Letters and symbols are not accepted in the ID field (typed, nothing submitted) |
| submit enabling | With a password, the submit button is enabled only for a 9-digit ID, and goes back to disabled when a digit is deleted |
| alternative methods | Quick login, biometric ID and smart card are offered |
| registration and recovery | The registration button and the forgot-password link are offered |

## Not covered, on purpose
- A successful login: it needs a real identity and an SMS / OTP code.
- Wrong credentials: written as a skipped test (`test.fixme` in `identification.spec.ts`), because it sends fake values to the real login system.
- Following every footer or news link: that would be many requests to a live site that blocks automated traffic.
