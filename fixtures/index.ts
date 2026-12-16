import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { IdentificationPage } from '../pages/IdentificationPage';
import { LoginPage } from '../pages/LoginPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { annotateIfBlocked } from './blocked';

type Pages = {
  /** Home page, already opened. */
  homePage: HomePage;
  loginPage: LoginPage;
  /** Identification page (login.gov.il), already opened. */
  identificationPage: IdentificationPage;
  searchResults: SearchResultsPage;
};

export const test = base.extend<Pages>({
  // Overrides the built-in `page`: flags failures caused by the site blocking us.
  page: async ({ page }, use, testInfo) => {
    await use(page);
    await annotateIfBlocked(page, testInfo);
  },
  homePage: async ({ page }, use) => {
    const home = new HomePage(page);
    const response = await home.goto();
    expect(response?.ok(), 'home page should return a 2xx status').toBeTruthy();
    await use(home);
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  identificationPage: async ({ page }, use) => {
    const ident = new IdentificationPage(page);
    await ident.goto();
    await expect(ident.heading).toBeVisible({ timeout: 90_000 }); // slow page
    await use(ident);
  },
  searchResults: async ({ page }, use) => {
    await use(new SearchResultsPage(page));
  },
});

export { expect };

/** A link target that is a real URL, not empty or "#". */
export const realHref = /^(\/|https?:\/\/)\S+/;
