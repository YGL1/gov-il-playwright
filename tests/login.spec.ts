import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

// The personal-area login ends in real identification (ID + SMS/OTP), so these tests
// follow the flow up to the government identification page and stop there.
// No credentials are entered anywhere.
test.describe('gov.il - personal area login flow', () => {
  test('home page exposes a login entry that points to my.gov.il', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await expect(home.loginLink).toBeVisible();
    await expect(home.loginLink).toHaveAttribute('href', /my\.gov\.il/);
  });

  test('login entry opens the personal-area landing page', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);
    await home.goto();
    await home.openLogin();
    await expect(page).toHaveURL(/my\.gov\.il/);
    await expect(login.heading).toBeVisible();
    await expect(login.identifyButton).toBeVisible();
    await expect(login.identifyButton).toBeEnabled();
  });

  test('"identify and enter" redirects to the government identification system', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);
    await home.goto();
    await home.openLogin();
    await expect(login.identifyButton).toBeVisible();
    await login.startIdentification();
    // Stop here: this is the real SSO page (ID / SMS / OTP). No credentials are submitted.
    await expect(page).toHaveURL(/login\.gov\.il/, { timeout: 30_000 });
    await expect(page).toHaveTitle(/הזדהות/);
  });
});
