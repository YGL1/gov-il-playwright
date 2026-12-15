import { Page, Locator } from '@playwright/test';
import { he } from '../locale/he';

/** gov.il search results (/he/Search?query=...). Results load asynchronously and can be slow. */
export class SearchResultsPage {
  readonly summary: Locator;
  readonly resultHeadings: Locator;

  constructor(private readonly page: Page) {
    this.summary = page.getByText(he.search.resultsSummary);
    this.resultHeadings = page.getByRole('heading', { level: 3 });
  }

  resultLinks(term: string | RegExp): Locator {
    return this.page.getByRole('link').filter({ hasText: term });
  }
}
