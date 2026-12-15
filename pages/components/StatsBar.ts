import { Page, Locator } from '@playwright/test';

/** Statistics strip, found by structure (numeric element in <main>), not by label text. */
export class StatsBar {
  readonly values: Locator;

  constructor(page: Page) {
    this.values = page.getByRole('main').getByText(/^[\d,]+$/);
  }

  /** The label sits right after its number. */
  labelOf(value: Locator): Locator {
    return value.locator('xpath=following-sibling::div[1]');
  }
}
