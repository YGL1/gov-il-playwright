import { test, expect } from '../fixtures';
import { he } from '../locale/he';

// Follows the flow up to the identification page and stops: no credentials are entered.
test.describe('gov.il - personal area login flow', () => {
  test('home page exposes a login entry that points to my.gov.il', { tag: '@smoke' }, async ({ homePage }) => {
    await expect(homePage.header.loginLink).toBeVisible();
    await expect(homePage.header.loginLink).toHaveAttribute('href', /my\.gov\.il/);
  });

  test('login entry leads through the personal area to the identification system', { tag: '@site-protected' }, async ({ page, homePage, loginPage }) => {
    await homePage.header.loginLink.click();
    await expect(page).toHaveURL(/my\.gov\.il/);
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.identifyButton).toBeEnabled();
    await loginPage.startIdentification();
    // Stop here: real SSO page.
    await expect(page).toHaveURL(/login\.gov\.il/, { timeout: 30_000 });
    await expect(page).toHaveTitle(he.login.identificationTitle);
  });
});
