import { Page, Locator } from '@playwright/test';

/**
 * Personal-area entry flow: gov.il -> my.gov.il (landing) -> login.gov.il (identification).
 * The flow is verified up to the identification page and stops there:
 * real login needs real identity + SMS/OTP, and no credentials are ever entered.
 */
export class LoginPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly identifyButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'אזור אישי ממשלתי', level: 1 });
    this.identifyButton = page.getByText('להזדהות וכניסה').first();
  }

  async startIdentification() {
    await this.identifyButton.click();
  }
}
