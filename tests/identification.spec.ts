import { BrowserContext } from '@playwright/test';
import { test, expect } from '../fixtures';
import { openSharedHome, attachScreenshotOnFailure } from '../fixtures/sharedHome';
import { throwIfBlocked } from '../fixtures/blocked';
import { IdentificationPage } from '../pages/IdentificationPage';
import { LoginPage } from '../pages/LoginPage';

// Reached through three pages, so opened once per file with long timeouts.
// Look only: nothing is typed or submitted.
test.describe('login.gov.il - identification page (look only)', () => {
  let context: BrowserContext;
  let ident: IdentificationPage;

  test.beforeAll(async ({ browser }, testInfo) => {
    test.setTimeout(180_000);
    const opened = await openSharedHome(browser, testInfo);
    context = opened.context;
    const page = opened.home.page;
    ident = new IdentificationPage(page);
    try {
      await opened.home.header.loginLink.click();
      await new LoginPage(page).startIdentification();
      await page.waitForURL(/login\.gov\.il/, { timeout: 60_000 });
      await expect(ident.heading).toBeVisible({ timeout: 90_000 }); // slow page
    } catch (error) {
      await throwIfBlocked(page);
      throw error;
    }
  });
  test.afterEach(async ({}, testInfo) => attachScreenshotOnFailure(ident.page, testInfo));
  test.afterAll(async () => context?.close());

  test('page shows the identification heading', async () => {
    await expect(ident.heading).toBeVisible();
  });

  test('password login form: ID and password fields, submit starts disabled', { tag: '@smoke' }, async () => {
    await expect(ident.idInput).toBeVisible();
    await expect(ident.idInput).toHaveAttribute('aria-required', 'true');
    await expect(ident.passwordInput).toBeVisible();
    await expect(ident.passwordInput).toHaveAttribute('type', 'password'); // masked
    // Empty form: submit stays disabled.
    await expect(ident.submitButton).toBeVisible();
    await expect(ident.submitButton).toBeDisabled();
  });

  test('alternative login methods are offered', async () => {
    await expect(ident.quickLogin).toBeVisible();
    await expect(ident.biometricId).toBeVisible();
    await expect(ident.smartCard).toBeVisible();
  });

  test('registration and forgot-password are offered', async () => {
    await expect(ident.registerButton).toBeVisible();
    await expect(ident.forgotPassword).toBeVisible();
  });
});
