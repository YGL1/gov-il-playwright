import { Page, Locator } from '@playwright/test';

/** Bottom statistics strip: number above a label (services / offices / digital forms). */
export class StatsBar {
  constructor(private readonly page: Page) {}

  label(text: string): Locator {
    return this.page.getByText(text, { exact: true });
  }

  /** The number is the element right before its label. */
  value(labelText: string): Locator {
    return this.label(labelText).locator('xpath=preceding-sibling::div[1]');
  }
}
