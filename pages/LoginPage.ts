import { Page, Locator } from '@playwright/test';
import { he } from '../locale/he';

/** my.gov.il landing page. The flow stops at the identification redirect: no credentials are entered. */
export class LoginPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly identifyButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: he.login.landingHeading, level: 1 });
    this.identifyButton = page.getByText(he.login.identifyButton).first();
  }

  async startIdentification() {
    await this.identifyButton.click();
  }
}
