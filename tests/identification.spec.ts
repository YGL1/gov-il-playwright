import { BrowserContext } from '@playwright/test';
import { test, expect } from '../fixtures';
import { openSharedPage } from '../fixtures/sharedPage';
import { annotateIfBlocked, throwIfBlocked } from '../fixtures/blocked';
import { IdentificationPage } from '../pages/IdentificationPage';

// Opened directly by URL (the login flow itself is covered in login.spec.ts), once per file, because the page is slow.
// Nothing is ever submitted; fake values are typed only to check client-side validation.
test.describe('login.gov.il - identification page (look only)', { tag: '@site-protected' }, () => {
  let context: BrowserContext;
  let ident: IdentificationPage;

  test.beforeAll(async ({ browser }, testInfo) => {
    test.setTimeout(120_000);
    const opened = await openSharedPage(browser, testInfo);
    context = opened.context;
    ident = new IdentificationPage(opened.page);
    try {
      await ident.goto();
      await expect(ident.heading).toBeVisible({ timeout: 90_000 }); // slow page
    } catch (error) {
      await throwIfBlocked(opened.page, testInfo);
      throw error;
    }
  });
  // The `page` fixture override doesn't cover the shared page, so check for a block here.
  test.afterEach(async ({}, testInfo) => annotateIfBlocked(ident.page, testInfo));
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
      // The field is masked (shows "-" placeholders), so match the digits only.
      await ident.idInput.pressSequentially('abc!');
      await expect(ident.idInput).toHaveValue(/^[-\s]*$/);
      await ident.idInput.pressSequentially('12ab34');
      await expect(ident.idInput).toHaveValue(/^1234[-\s]*$/);
    });

    test('ID that is too short shows an error', async () => {
      await ident.idInput.pressSequentially('30399393'); // 8 digits
      await ident.idInput.press('Tab'); // leave the field
      await expect(ident.idTooShortError).toBeVisible();
    });

    test('9-digit ID with a bad check digit shows an error', async () => {
      await ident.idInput.pressSequentially('303000000');
      await ident.idInput.press('Tab');
      await expect(ident.idInvalidError).toBeVisible();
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

  // Skipped: it sends fake values to the real login system.
  test.fixme('wrong credentials: fake ID and password show an error', async () => {
    await ident.idInput.fill('000000000');
    await ident.passwordInput.fill('fake-password');
    await ident.submitButton.click();
    await expect(ident.errorMessage).toBeVisible();
    await expect(ident.page).toHaveURL(/login\.gov\.il/);
  });
});
