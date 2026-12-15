import { BrowserContext } from '@playwright/test';
import { test, expect } from '../fixtures';
import { openSharedHome, attachScreenshotOnFailure } from '../fixtures/sharedHome';
import { throwIfBlocked } from '../fixtures/blocked';
import { IdentificationPage } from '../pages/IdentificationPage';
import { LoginPage } from '../pages/LoginPage';

// Reached through three pages, so opened once per file with long timeouts.
// Nothing is ever submitted; fake values are typed only to check client-side validation.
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
      await throwIfBlocked(page, testInfo);
      throw error;
    }
  });
  test.afterEach(async ({}, testInfo) => attachScreenshotOnFailure(ident.page, testInfo));
  test.afterAll(async () => context?.close());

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

  // Client-side only: nothing is submitted. Each test starts with empty fields.
  test.describe('ID field validation', () => {
    test.beforeEach(async () => {
      await ident.idInput.fill('');
      await ident.passwordInput.fill('');
    });

    test('ID field accepts digits only', async () => {
      await ident.idInput.pressSequentially('abc-!');
      await expect(ident.idInput).toHaveValue('');
      await ident.idInput.pressSequentially('12ab34');
      await expect(ident.idInput).toHaveValue('1234');
    });

    test('submit is enabled only with a 9-digit ID and a password', async () => {
      await ident.passwordInput.fill('fake-password');
      await ident.idInput.pressSequentially('12345678');
      await expect(ident.submitButton).toBeDisabled(); // 8 digits
      await ident.idInput.pressSequentially('9');
      await expect(ident.submitButton).toBeEnabled(); // 9 digits
      await ident.idInput.press('Backspace');
      await expect(ident.submitButton).toBeDisabled(); // back to 8
    });
  });

  test('registration and forgot-password are offered', async () => {
    await expect(ident.registerButton).toBeVisible();
    await expect(ident.forgotPassword).toBeVisible();
  });

  test('wrong credentials: fake ID and password show an error', async () => {
    await ident.idInput.fill('000000000');
    await ident.passwordInput.fill('fake-password');
    await ident.submitButton.click();
    await expect(ident.errorMessage).toBeVisible();
    await expect(ident.page).toHaveURL(/login\.gov\.il/);
  });
});
