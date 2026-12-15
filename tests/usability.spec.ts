import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('gov.il - usability', () => {
  let home: HomePage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    await home.goto();
  });

  test('home page loads with title, header, search and footer', async ({ page }) => {
    await expect(page).toHaveTitle(/gov|ממשלת|שירותים|ישראל/i);
    await expect(page).toHaveURL(/gov\.il/);
    await expect(home.header).toBeVisible();
    await expect(home.searchInput).toBeVisible();
    await expect(home.footer).toBeAttached();
  });

  test('navigation: clicking "services/offices" moves to a new page with a heading', async ({ page }) => {
    const startUrl = page.url();
    await expect(home.servicesLink).toBeVisible();
    await home.servicesLink.click();
    await expect(page).not.toHaveURL(startUrl);
    await expect(page.getByRole('heading').first()).toBeVisible();
  });

  test('search: a known term returns results', async ({ page }) => {
    await home.search('דרכון');
    await expect(page).toHaveURL(/search|query|q=|דרכון|%D7%93/i);
    await expect(page.getByRole('link').filter({ hasText: /דרכון/ }).first()).toBeVisible();
  });

  test('search: nonsense term does not crash the page', async ({ page }) => {
    await home.search('zzzxqwy123nonexistent');
    await expect(page.locator('body')).toBeVisible();
    await expect(page.getByRole('heading').first()).toBeVisible();
  });

  test('elements: header links are visible, enabled and have real hrefs', async ({ page }) => {
    const links = home.header.getByRole('link');
    const count = await links.count();
    expect(count, 'header should contain links').toBeGreaterThan(0);
    for (let i = 0; i < Math.min(count, 10); i++) {
      const link = links.nth(i);
      if (!(await link.isVisible())) continue; // skip hidden mobile-menu items
      await expect(link).toBeEnabled();
      const href = await link.getAttribute('href');
      expect(href, `link #${i} should have an href`).toBeTruthy();
      expect(href).not.toBe('#');
    }
  });

  test('elements: no uncaught JS errors on the home page', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('load');
    expect(errors, `uncaught page errors: ${errors.join(' | ')}`).toHaveLength(0);
  });
});
