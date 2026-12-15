import { test, expect } from '../fixtures';
import { he } from '../locale/he';

test.describe('gov.il - usability', () => {
  test('home page loads with title, header, search and footer', { tag: '@smoke' }, async ({ page, homePage }) => {
    await expect(page).toHaveTitle(he.homeTitle);
    await expect(page).toHaveURL(/gov\.il/);
    await expect(homePage.header.root).toBeVisible();
    await expect(homePage.searchInput).toBeVisible();
    await expect(homePage.footer.root).toBeAttached();
  });

  test('navigation: "government offices" link opens the offices page', async ({ page, homePage }) => {
    await expect(homePage.header.officesLink).toBeVisible();
    await homePage.header.officesLink.click();
    await expect(page).toHaveURL(/departments/);
    await expect(page.getByRole('heading').first()).toBeVisible();
  });

  test('language menu offers English with the right link', async ({ homePage }) => {
    await homePage.header.languageButton.click();
    await expect(homePage.header.languageLink(he.header.english)).toBeVisible();
    await expect(homePage.header.languageLink(he.header.english)).toHaveAttribute('href', '/en/');
  });

  test('search: typing a term and pressing Enter navigates to the search URL', async ({ page, homePage }) => {
    // Checks only OUR side (the search box and the navigation). It does not depend on the
    // results page, which gov.il's bot protection may block.
    await homePage.search(he.search.knownTerm);
    await expect(page).toHaveURL(new RegExp(`/he/Search\\?query=${encodeURIComponent(he.search.knownTerm)}`));
  });

  test('search: a known term returns results', { tag: '@smoke' }, async ({ page, homePage, searchResults }) => {
    await homePage.search(he.search.knownTerm);
    await expect(page).toHaveURL(/Search\?query=/i);
    // Results are loaded asynchronously and can be slow.
    await expect(searchResults.summary).toBeVisible({ timeout: 30_000 });
    await expect(searchResults.resultLinks(he.search.knownTerm).first()).toBeVisible();
  });

  test('search: nonsense term does not crash the page', async ({ page, homePage, searchResults }) => {
    await homePage.search('zzzxqwy123nonexistent');
    await expect(page).toHaveURL(/Search\?query=/i);
    await expect(homePage.header.root).toBeVisible(); // page still renders normally
    await expect(searchResults.summary).toHaveCount(0);
  });

  test('suggested question: clicking a chip searches for it', async ({ page, homePage }) => {
    const chip = homePage.popularQuestions.chips.first();
    const question = (await chip.innerText()).trim();
    await chip.click();
    // Either the chip text lands in the search box or we go straight to the results page.
    await expect
      .poll(async () => page.url().includes('Search') || (await homePage.searchInput.inputValue()).includes(question.slice(0, 10)))
      .toBeTruthy();
  });

  test('header: links are visible, enabled and have real hrefs', async ({ homePage }) => {
    const links = homePage.header.links;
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

  test('accessibility basics: lang, rtl, skip link and main landmark', async ({ page, homePage }) => {
    await expect(page.locator('html')).toHaveAttribute('lang', 'he');
    await expect(page.locator('body')).toHaveAttribute('dir', 'rtl');
    await expect(homePage.header.skipLink).toHaveAttribute('href', /#content$/);
    await expect(homePage.main).toBeAttached();
  });
});
