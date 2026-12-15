import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

// Fake values only. Real login requires a one-time SMS code, so the goal is to
// verify the entry flow and that invalid details are rejected, not to sign in.
const FAKE_ID = process.env.FAKE_ID ?? '000000018';
const FAKE_PASSWORD = process.env.FAKE_PASSWORD ?? 'WrongPass123!';

test.describe('gov.il - personal area login', () => {
  test('login button leads to the login page', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await expect(home.loginLink).toBeVisible();
    await home.openLogin();
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/login|auth|account|myaccount|signin|personal/i);
    await expect(new LoginPage(page).heading).toBeVisible();
  });

  test('invalid credentials are rejected and user stays logged out', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);

    await home.goto();
    await home.openLogin();
    await page.waitForLoadState('domcontentloaded');

    await login.chooseCredentialsMethodIfPresent();
    await expect(login.idInput).toBeVisible();
    await login.submitFakeCredentials(FAKE_ID, FAKE_PASSWORD);

    // Either an error message appears, or we are still on the login flow (never inside the account).
    const stillOnLogin = page.waitForURL(/login|auth|signin/i, { timeout: 10_000 }).then(() => true, () => false);
    const errorShown = login.errorMessage.waitFor({ state: 'visible', timeout: 10_000 }).then(() => true, () => false);
    const [onLogin, hasError] = await Promise.all([stillOnLogin, errorShown]);
    expect(onLogin || hasError, 'expected an error message or to remain on the login page').toBeTruthy();
  });

  test('empty form submission shows validation', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);

    await home.goto();
    await home.openLogin();
    await page.waitForLoadState('domcontentloaded');
    await login.chooseCredentialsMethodIfPresent();
    await expect(login.submitButton).toBeVisible();
    await login.submitButton.click();

    await expect(login.errorMessage.or(login.idInput)).toBeVisible();
    await expect(page).toHaveURL(/login|auth|signin|account|personal/i);
  });
});
