import { Page, Locator } from '@playwright/test';

/** Site header: logo, main menu, language switcher, call-center phone, personal-area entry. */
export class HeaderComponent {
  readonly root: Locator;
  readonly skipLink: Locator;
  readonly logo: Locator;
  readonly nav: Locator;
  readonly officesLink: Locator;
  readonly branchesLink: Locator;
  readonly servicesMenuButton: Locator;
  readonly infoMenuButton: Locator;
  readonly languageButton: Locator;
  readonly phoneLink: Locator;
  readonly loginLink: Locator;
  readonly links: Locator;

  constructor(page: Page) {
    this.root = page.locator('header');
    this.skipLink = this.root.getByRole('link', { name: 'דלג לתוכן האתר' });
    this.logo = this.root.getByRole('link', { name: 'לדף הבית של Gov.il' });
    this.nav = this.root.getByRole('navigation');
    this.servicesMenuButton = this.nav.getByRole('button', { name: 'שירותים' });
    this.infoMenuButton = this.nav.getByRole('button', { name: 'מידע' });
    this.officesLink = this.nav.getByRole('link', { name: 'משרדים וגופי ממשל' });
    this.branchesLink = this.nav.getByRole('link', { name: 'קבלת קהל' });
    this.languageButton = this.root.getByRole('button', { name: 'בחירת שפה' });
    this.phoneLink = this.root.getByRole('link', { name: /מוקד מענה ממשלתי מרכזי/ });
    this.loginLink = this.root.getByRole('link', { name: 'כניסה לאזור האישי הממשלתי' });
    this.links = this.root.getByRole('link');
  }

  languageLink(name: string): Locator {
    return this.root.getByRole('link', { name, exact: true });
  }
}
