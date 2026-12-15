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

  test('navigation: "government offices" link opens the offices page', async ({ page }) => {
    await expect(home.officesLink).toBeVisible();
    await home.officesLink.click();
    await expect(page).toHaveURL(/departments/);
    await expect(page.getByRole('heading').first()).toBeVisible();
  });

  test('search: a known term returns results', async ({ page }) => {
    await home.search('דרכון');
    await expect(page).toHaveURL(/Search\?query=/i);
    // Results are loaded asynchronously and can be slow.
    await expect(page.getByText(/נמצאו .* בנושא/)).toBeVisible({ timeout: 30_000 });
    await expect(page.getByRole('link').filter({ hasText: /דרכון/ }).first()).toBeVisible();
  });

  test('search: nonsense term does not crash the page', async ({ page }) => {
    await home.search('zzzxqwy123nonexistent');
    await expect(page).toHaveURL(/Search\?query=/i);
    await expect(home.header).toBeVisible(); // page still renders normally
    await expect(page.getByText(/נמצאו .* בנושא/)).toHaveCount(0);
  });

  test('elements: header links are visible, enabled and have real hrefs', async ({ page }) => {
    const links = home.header.getByRole('link');
    await expect(links.first()).toBeVisible(); // links render after hydration; count() does not auto-wait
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
