import { Page, Locator } from '@playwright/test';

/**
 * Bottom statistics strip: a number with a label next to it.
 * Found by structure (a numeric element inside <main>), so renamed or added stats don't break it.
 */
export class StatsBar {
  readonly values: Locator;

  constructor(page: Page) {
    this.values = page.getByRole('main').getByText(/^[\d,]+$/);
  }

  /** The label is the element right after its number. */
  labelOf(value: Locator): Locator {
    return value.locator('xpath=following-sibling::div[1]');
  }
}
