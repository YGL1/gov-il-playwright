import { Page, Locator } from '@playwright/test';
import { he } from '../locale/he';

/** login.gov.il identification page. Nothing is submitted. Slow to load. */
export class IdentificationPage {
  readonly heading: Locator;
  readonly idInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly forgotPassword: Locator;
  readonly registerButton: Locator;
  readonly errorMessage: Locator;
  readonly idTooShortError: Locator;
  readonly idInvalidError: Locator;
  readonly quickLogin: Locator;
  readonly biometricId: Locator;
  readonly smartCard: Locator;

  /** Direct link to the password form (skips gov.il and my.gov.il). */
  static readonly url = 'https://login.gov.il/nidp/saml2/sso?id=usernamePasswordSMSOtp&sid=0&option=credential&sid=0';

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: he.identification.heading, level: 1 });
    this.idInput = page.getByLabel(he.identification.idField);
    this.passwordInput = page.getByLabel(he.identification.passwordField, { exact: true });
    this.submitButton = page.getByRole('button', { name: he.identification.submit, exact: true });
    this.forgotPassword = page.getByText(he.identification.forgotPassword);
    this.registerButton = page.getByRole('button', { name: he.identification.register }).filter({ visible: true }).first();
    this.errorMessage = page.locator('#errorMessage');
    this.idTooShortError = page.getByText(he.identification.idTooShort);
    this.idInvalidError = page.getByText(he.identification.idInvalid);
    // Alternative methods: role=button containers with stable ids.
    this.quickLogin = page.locator('#passkeyContainer');
    this.biometricId = page.locator('#bioIdContainer');
    this.smartCard = page.locator('#smartCardContainer');
  }

  async goto() {
    return this.page.goto(IdentificationPage.url, { waitUntil: 'domcontentloaded' });
  }
}
