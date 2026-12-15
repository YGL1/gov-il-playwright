import { Page, Locator } from '@playwright/test';

/**
 * Government login page (reached from the personal-area / login button).
 * Never use real credentials: the real flow ends in an SMS / one-time code.
 */
export class LoginPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly passwordMethod: Locator;
  readonly idInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading').first();
    // Some login methods are tabs/buttons; the username+password one is the simplest to automate.
    this.passwordMethod = page
      .getByRole('tab', { name: /סיסמה|שם משתמש/ })
      .or(page.getByRole('button', { name: /סיסמה|שם משתמש/ }))
      .or(page.getByRole('link', { name: /סיסמה|שם משתמש/ }))
      .first();
    this.idInput = page
      .getByLabel(/תעודת זהות|מספר זהות|ת\.ז|שם משתמש/)
      .or(page.getByPlaceholder(/תעודת זהות|מספר זהות|שם משתמש/))
      .first();
    this.passwordInput = page.locator('input[type="password"]').first();
    this.submitButton = page.getByRole('button', { name: /כניסה|התחבר|המשך|שלח/ }).first();
    this.errorMessage = page
      .getByRole('alert')
      .or(page.getByText(/שגוי|לא תקין|לא נכון|שגיאה|נסו שוב|invalid|incorrect/i))
      .first();
  }

  async chooseCredentialsMethodIfPresent() {
    if (await this.passwordMethod.isVisible().catch(() => false)) {
      await this.passwordMethod.click();
    }
  }

  async submitFakeCredentials(id: string, password: string) {
    await this.idInput.fill(id);
    if (await this.passwordInput.isVisible().catch(() => false)) {
      await this.passwordInput.fill(password);
    }
    await this.submitButton.click();
  }
}
