import { Page, Locator, expect } from '@playwright/test';

/** gov.il home page. Locators use roles/visible text, not CSS classes, so they survive redesigns. */
export class HomePage {
  readonly page: Page;
  readonly header: Locator;
  readonly footer: Locator;
  readonly searchInput: Locator;
  readonly mainNav: Locator;
  readonly servicesLink: Locator;
  readonly loginLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.locator('header').first();
    this.footer = page.locator('footer').first();
    this.searchInput = page
      .getByRole('searchbox')
      .or(page.getByRole('combobox', { name: /חיפוש|חפש/ }))
      .or(page.getByPlaceholder(/חיפוש|חפש/))
      .first();
    this.mainNav = page.getByRole('navigation').first();
    this.servicesLink = page.getByRole('link', { name: /שירותים|משרדי הממשלה/ }).first();
    this.loginLink = page
      .getByRole('link', { name: /כניסה|התחברות|אזור אישי|החשבון שלי/ })
      .or(page.getByRole('button', { name: /כניסה|התחברות|אזור אישי|החשבון שלי/ }))
      .first();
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
