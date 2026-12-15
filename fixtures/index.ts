import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { annotateIfBlocked } from './blocked';

type Pages = {
  /** Home page already opened at /he. */
  homePage: HomePage;
  loginPage: LoginPage;
  searchResults: SearchResultsPage;
};

export const test = base.extend<Pages>({
  // Overrides the built-in `page` for EVERY test: after each failing test, check whether
  // the site blocked us and label the report accordingly.
  page: async ({ page }, use, testInfo) => {
    await use(page);
    await annotateIfBlocked(page, testInfo);
  },
  homePage: async ({ page }, use) => {
    const home = new HomePage(page);
    await home.goto();
    await use(home);
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  searchResults: async ({ page }, use) => {
    await use(new SearchResultsPage(page));
  },
});

export { expect };
