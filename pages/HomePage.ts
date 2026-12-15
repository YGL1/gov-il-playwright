import { Page, Locator, expect } from '@playwright/test';
import { HeaderComponent } from './components/HeaderComponent';
import { FooterComponent } from './components/FooterComponent';
import { StatsBar } from './components/StatsBar';
import { NewsCarousel } from './components/NewsCarousel';
import { ImportantUpdates } from './components/ImportantUpdates';
import { LifeEvents } from './components/LifeEvents';
import { PopularQuestions } from './components/PopularQuestions';
import { ChatWidget } from './components/ChatWidget';

/**
 * gov.il home page. It only composes the section components and owns the search box;
 * locators use roles / accessible names (checked against a saved copy of the live page).
 */
export class HomePage {
  readonly header: HeaderComponent;
  readonly footer: FooterComponent;
  readonly stats: StatsBar;
  readonly news: NewsCarousel;
  readonly updates: ImportantUpdates;
  readonly lifeEvents: LifeEvents;
  readonly popularQuestions: PopularQuestions;
  readonly chat: ChatWidget;
  readonly main: Locator;
  readonly searchHeading: Locator;
  readonly searchInput: Locator;

  constructor(readonly page: Page) {
    this.header = new HeaderComponent(page);
    this.footer = new FooterComponent(page);
    this.stats = new StatsBar(page);
    this.news = new NewsCarousel(page);
    this.updates = new ImportantUpdates(page);
    this.lifeEvents = new LifeEvents(page);
    this.popularQuestions = new PopularQuestions(page);
    this.chat = new ChatWidget(page);
    this.main = page.getByRole('main');
    this.searchHeading = page.getByRole('heading', { name: /כל מה שרצית לדעת/, level: 2 });
    this.searchInput = page.getByRole('combobox', { name: 'שדה חיפוש' });
  }

  async goto() {
    const response = await this.page.goto('/he', { waitUntil: 'domcontentloaded' });
    expect(response?.ok(), 'home page should return a 2xx status').toBeTruthy();
  }

  async search(term: string) {
    await this.searchInput.click();
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }
}
