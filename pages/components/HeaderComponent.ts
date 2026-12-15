import { Page, Locator } from '@playwright/test';
import { he } from '../../locale/he';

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
    this.skipLink = this.root.getByRole('link', { name: he.header.skipLink });
    this.logo = this.root.getByRole('link', { name: he.header.logo });
    this.nav = this.root.getByRole('navigation');
    this.servicesMenuButton = this.nav.getByRole('button', { name: he.header.servicesMenu });
    this.infoMenuButton = this.nav.getByRole('button', { name: he.header.infoMenu });
    this.officesLink = this.nav.getByRole('link', { name: he.header.offices });
    this.branchesLink = this.nav.getByRole('link', { name: he.header.branches });
    this.languageButton = this.root.getByRole('button', { name: he.header.languageButton });
    this.phoneLink = this.root.getByRole('link', { name: he.header.phone });
    this.loginLink = this.root.getByRole('link', { name: he.header.login });
    this.links = this.root.getByRole('link');
  }

  languageLink(name: string): Locator {
    return this.root.getByRole('link', { name, exact: true });
  }
}
