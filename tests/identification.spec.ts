import { test, expect } from '../fixtures';

// Opened directly by URL (the login flow itself is covered in login.spec.ts).
// Nothing is ever submitted; fake values are typed only to check client-side validation.
test.describe('login.gov.il - identification page (look only)', { tag: '@site-protected' }, () => {
  test.describe.configure({ timeout: 120_000 }); // slow page

  test('password login form: ID and password fields, submit starts disabled', { tag: '@smoke' }, async ({ identificationPage: ident }) => {
    await expect(ident.idInput).toBeVisible();
    await expect(ident.idInput).toHaveAttribute('aria-required', 'true');
    await expect(ident.passwordInput).toBeVisible();
    await expect(ident.passwordInput).toHaveAttribute('type', 'password'); // masked
    // Empty form: submit stays disabled.
    await expect(ident.submitButton).toBeVisible();
    await expect(ident.submitButton).toBeDisabled();
  });

  test('alternative login methods are offered', async ({ identificationPage: ident }) => {
    await expect(ident.quickLogin).toBeVisible();
    await expect(ident.biometricId).toBeVisible();
    await expect(ident.smartCard).toBeVisible();
  });

  // Client-side only: nothing is submitted.
  test.describe('ID field validation', () => {
    test('ID field accepts digits only', async ({ identificationPage: ident }) => {
      // The field is masked (shows "-" placeholders), so match the digits only.
      await ident.idInput.pressSequentially('abc!');
      await expect(ident.idInput).toHaveValue(/^[-\s]*$/);
      await ident.idInput.pressSequentially('12ab34');
      await expect(ident.idInput).toHaveValue(/^1234[-\s]*$/);
    });

    test('ID that is too short shows an error', async ({ identificationPage: ident }) => {
      await ident.idInput.pressSequentially('30399393'); // 8 digits
      await ident.idInput.press('Tab'); // leave the field
      await expect(ident.idTooShortError).toBeVisible();
    });

    test('9-digit ID with a bad check digit shows an error', async ({ identificationPage: ident }) => {
      await ident.idInput.pressSequentially('303000000');
      await ident.idInput.press('Tab');
      await expect(ident.idInvalidError).toBeVisible();
    });

    test('submit is enabled only with a 9-digit ID and a password', async ({ identificationPage: ident }) => {
      await ident.passwordInput.fill('fake-password');
      await ident.idInput.pressSequentially('12345678');
      await expect(ident.submitButton).toBeDisabled(); // 8 digits
      await ident.idInput.pressSequentially('9');
      await expect(ident.submitButton).toBeEnabled(); // 9 digits
      await ident.idInput.press('Backspace');
      await expect(ident.submitButton).toBeDisabled(); // back to 8
    });
  });

  test('registration and forgot-password are offered', async ({ identificationPage: ident }) => {
    await expect(ident.registerButton).toBeVisible();
    await expect(ident.forgotPassword).toBeVisible();
  });

  // Skipped: it sends fake values to the real login system.
  test.fixme('wrong credentials: fake ID and password show an error', async ({ identificationPage: ident }) => {
    await ident.idInput.fill('000000000');
    await ident.passwordInput.fill('fake-password');
    await ident.submitButton.click();
    await expect(ident.errorMessage).toBeVisible();
    await expect(ident.page).toHaveURL(/login\.gov\.il/);
  });
});
