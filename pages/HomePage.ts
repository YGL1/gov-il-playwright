import { Page, Locator } from '@playwright/test';
import { HeaderComponent } from './components/HeaderComponent';
import { FooterComponent } from './components/FooterComponent';
import { StatsBar } from './components/StatsBar';
import { NewsCarousel } from './components/NewsCarousel';
import { ImportantUpdates } from './components/ImportantUpdates';
import { LifeEvents } from './components/LifeEvents';
import { PopularQuestions } from './components/PopularQuestions';
import { he } from '../locale/he';

/** gov.il home page: composes the section components and owns the search box. */
export class HomePage {
  readonly header: HeaderComponent;
  readonly footer: FooterComponent;
  readonly stats: StatsBar;
  readonly news: NewsCarousel;
  readonly updates: ImportantUpdates;
  readonly lifeEvents: LifeEvents;
  readonly popularQuestions: PopularQuestions;
  readonly main: Locator;
  readonly searchInput: Locator;
  /** Links that open in a new tab (footer and life events). */
  readonly newTabLinks: Locator;

  constructor(readonly page: Page) {
    this.header = new HeaderComponent(page);
    this.footer = new FooterComponent(page);
    this.stats = new StatsBar(page);
    this.news = new NewsCarousel(page);
    this.updates = new ImportantUpdates(page);
    this.lifeEvents = new LifeEvents(page);
    this.popularQuestions = new PopularQuestions(page);
    this.main = page.getByRole('main');
    this.searchInput = page.getByRole('combobox', { name: he.home.searchBox });
    this.newTabLinks = page.locator('footer a[target="_blank"], #sectionTopicWithTitleLinks a[target="_blank"]');
  }

  async goto() {
    return this.page.goto('/he', { waitUntil: 'domcontentloaded' });
  }

  async search(term: string) {
    await this.searchInput.click();
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }
}
