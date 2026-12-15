import { test, expect } from '../fixtures';
import { he } from '../locale/he';

// The personal-area login ends in real identification (ID + SMS/OTP), so these tests
// follow the flow up to the government identification page and stop there.
// No credentials are entered anywhere.
test.describe('gov.il - personal area login flow', () => {
  test('home page exposes a login entry that points to my.gov.il', { tag: '@smoke' }, async ({ homePage }) => {
    await expect(homePage.header.loginLink).toBeVisible();
    await expect(homePage.header.loginLink).toHaveAttribute('href', /my\.gov\.il/);
  });

  test('login entry opens the personal-area landing page', async ({ page, homePage, loginPage }) => {
    await homePage.header.loginLink.click();
    await expect(page).toHaveURL(/my\.gov\.il/);
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.identifyButton).toBeVisible();
    await expect(loginPage.identifyButton).toBeEnabled();
  });

  test('"identify and enter" redirects to the government identification system', async ({ page, homePage, loginPage }) => {
    await homePage.header.loginLink.click();
    await expect(loginPage.identifyButton).toBeVisible();
    await loginPage.startIdentification();
    // Stop here: this is the real SSO page (ID / SMS / OTP). No credentials are submitted.
    await expect(page).toHaveURL(/login\.gov\.il/, { timeout: 30_000 });
    await expect(page).toHaveTitle(he.login.identificationTitle);
  });
});
