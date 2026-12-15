import { Page, Locator, expect } from '@playwright/test';

/** gov.il home page. Locators use roles / accessible names (verified against the live site). */
export class HomePage {
  readonly page: Page;
  readonly header: Locator;
  readonly footer: Locator;
  readonly searchInput: Locator;
  readonly mainNav: Locator;
  readonly officesLink: Locator;
  readonly loginLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.getByRole('banner');
    this.footer = page.locator('footer').first();
    this.searchInput = page.getByRole('combobox', { name: 'שדה חיפוש' });
    this.mainNav = this.header.getByRole('navigation');
    this.officesLink = this.mainNav.getByRole('link', { name: 'משרדים וגופי ממשל' });
    this.loginLink = this.header.getByRole('link', { name: 'כניסה לאזור האישי הממשלתי' });
  }

  async goto() {
    const response = await this.page.goto('/he', { waitUntil: 'domcontentloaded' });
    expect(response?.ok(), 'home page should return a 2xx status').toBeTruthy();
  }

  async search(term: string) {
    await this.searchInput.click();
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }

  async openLogin() {
    await this.loginLink.click();
  }
}
