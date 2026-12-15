import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

type Pages = {
  /** Home page already opened at /he. */
  homePage: HomePage;
  loginPage: LoginPage;
  searchResults: SearchResultsPage;
};

export const test = base.extend<Pages>({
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
