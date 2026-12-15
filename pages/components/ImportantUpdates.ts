import { Page, Locator } from '@playwright/test';
import { he } from '../../locale/he';

/** "Important updates" promo cards. */
export class ImportantUpdates {
  readonly heading: Locator;
  readonly section: Locator;
  readonly cards: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: he.home.updatesHeading, level: 2 });
    // The cards sit in the block after the heading.
    this.section = this.heading.locator('xpath=ancestor::div[2]/following-sibling::div[1]');
    this.cards = this.section.getByRole('link');
  }
}
