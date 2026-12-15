import { Page, Locator } from '@playwright/test';
import { he } from '../../locale/he';

/** "News from government offices" carousel. */
export class NewsCarousel {
  readonly heading: Locator;
  readonly root: Locator;
  readonly cards: Locator;
  readonly links: Locator;
  readonly nextButton: Locator;
  readonly prevButton: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: he.home.newsHeading, level: 2 });
    this.root = page.locator('#news-gallery');
    this.cards = this.root.getByRole('listitem');
    this.links = this.cards.getByRole('link');
    this.nextButton = this.root.getByRole('button', { name: he.home.newsNext });
    this.prevButton = this.root.getByRole('button', { name: he.home.newsPrev });
  }

  /** Indexes of the cards that are currently inside the carousel viewport. */
  async visibleCardIndexes(): Promise<number[]> {
    const rootBox = await this.root.boundingBox();
    if (!rootBox) return [];
    const total = await this.cards.count();
    const visible: number[] = [];
    for (let i = 0; i < total; i++) {
      const box = await this.cards.nth(i).boundingBox();
      if (box && box.x >= rootBox.x - 1 && box.x + box.width <= rootBox.x + rootBox.width + 1) {
        visible.push(i);
      }
    }
    return visible;
  }
}
