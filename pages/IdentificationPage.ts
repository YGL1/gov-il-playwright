import { Page, Locator } from '@playwright/test';
import { he } from '../locale/he';

/**
 * login.gov.il: the national identification page (password login with alternative methods).
 * Tests only LOOK at this page: nothing is typed and nothing is submitted.
 * It loads slowly, so callers should use generous timeouts.
 */
export class IdentificationPage {
  readonly heading: Locator;
  readonly idInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly forgotPassword: Locator;
  readonly registerButton: Locator;
  readonly quickLogin: Locator;
  readonly biometricId: Locator;
  readonly smartCard: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: he.identification.heading, level: 1 });
    this.idInput = page.getByLabel(he.identification.idField);
    this.passwordInput = page.getByLabel(he.identification.passwordField, { exact: true });
    this.submitButton = page.getByRole('button', { name: he.identification.submit, exact: true });
    this.forgotPassword = page.getByText(he.identification.forgotPassword);
    this.registerButton = page.getByRole('button', { name: he.identification.register }).filter({ visible: true }).first();
    // The three alternative methods are role=button containers with stable ids.
    this.quickLogin = page.locator('#passkeyContainer');
    this.biometricId = page.locator('#bioIdContainer');
    this.smartCard = page.locator('#smartCardContainer');
  }
}
