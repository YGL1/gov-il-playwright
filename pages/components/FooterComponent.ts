import { Page, Locator } from '@playwright/test';

/** Site footer: three link columns, social links and back-to-top. */
export class FooterComponent {
  readonly root: Locator;
  readonly columnLinks: Locator;
  readonly socialLinks: Locator;
  readonly backToTop: Locator;

  constructor(page: Page) {
    this.root = page.locator('footer');
    this.columnLinks = this.root.locator('ul[id^="supportLinks_"] a');
    this.socialLinks = this.root.locator('#networksList a');
    this.backToTop = this.root.getByRole('button', { name: 'חזרה לראש הדף' });
  }

  columnHeading(name: string): Locator {
    return this.root.getByRole('heading', { name, level: 5 });
  }

  link(name: string): Locator {
    return this.columnLinks.filter({ hasText: name });
  }
}
