import { Page, Locator } from '@playwright/test';
import { he } from '../../locale/he';

/** "Information and services for life events" grid with a show more / show less toggle. */
export class LifeEvents {
  readonly heading: Locator;
  readonly root: Locator;
  readonly cards: Locator;
  readonly toggle: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: he.home.lifeEventsHeading, level: 2 });
    this.root = page.locator('#sectionTopicWithTitleLinks');
    this.cards = this.root.getByRole('link').filter({ visible: true });
    this.toggle = this.root.getByRole('button', { name: he.home.lifeEventsToggle });
  }
}
