import { Page, Locator } from '@playwright/test';
import { he } from '../../locale/he';

/** Site footer: link columns, social links and back-to-top. */
export class FooterComponent {
  readonly root: Locator;
  readonly columnHeadings: Locator;
  readonly columnLinks: Locator;
  readonly socialLinks: Locator;
  readonly backToTop: Locator;
  /** Legally required page, found by its URL (the link text may change). */
  readonly accessibilityStatement: Locator;

  constructor(page: Page) {
    this.root = page.locator('footer');
    this.columnHeadings = this.root.getByRole('heading', { level: 5 });
    this.columnLinks = this.root.locator('ul[id^="supportLinks_"] a');
    this.socialLinks = this.root.locator('#networksList a');
    this.backToTop = this.root.getByRole('button', { name: he.footer.backToTop });
    this.accessibilityStatement = this.root.locator('a[href*="accessibility"]');
  }
}
