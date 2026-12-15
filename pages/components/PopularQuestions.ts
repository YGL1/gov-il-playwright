import { Page, Locator } from '@playwright/test';

/** Suggested-question chips under the home search box. */
export class PopularQuestions {
  readonly root: Locator;
  readonly chips: Locator;

  constructor(page: Page) {
    this.root = page.locator('#hp-banner-tags');
    this.chips = this.root.getByRole('button');
  }
}
