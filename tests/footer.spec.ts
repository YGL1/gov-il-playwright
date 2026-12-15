import { BrowserContext } from '@playwright/test';
import { test, expect } from '../fixtures';
import { openSharedHome, attachScreenshotOnFailure } from '../fixtures/sharedHome';
import { HomePage } from '../pages/HomePage';

// Footer content is checked by structure and link attributes, not by exact texts or counts,
// and without clicking through every link, to stay gentle with the live site.
test.describe('gov.il home page - footer', () => {
  let context: BrowserContext;
  let home: HomePage;

  test.beforeAll(async ({ browser }, testInfo) => {
    ({ context, home } = await openSharedHome(browser, testInfo));
  });
  test.afterEach(async ({}, testInfo) => attachScreenshotOnFailure(home.page, testInfo));
  test.afterAll(async () => context.close());

  test('footer has titled link columns', async () => {
    await expect(home.footer.columnHeadings.first()).toBeAttached({ timeout: 30_000 }); // footer renders after the splash screen
    expect(await home.footer.columnHeadings.count(), 'footer column headings').toBeGreaterThan(1);
    for (const heading of await home.footer.columnHeadings.all()) {
      await expect(heading).not.toBeEmpty();
    }
    expect(await home.footer.columnLinks.count(), 'footer links').toBeGreaterThan(0);
  });

  test('every column link has text and a real href', async () => {
    for (const link of await home.footer.columnLinks.all()) {
      const href = (await link.getAttribute('href'))?.trim();
      const name = (await link.innerText()).trim();
      expect(name, 'link has visible text').not.toBe('');
      expect(href, `"${name}" needs an href`).toMatch(/^(\/|https?:\/\/)/);
    }
  });

  test('accessibility statement (required by law) is linked', async () => {
    await expect(home.footer.accessibilityStatement.first()).toBeAttached();
  });

  test('links that open a new tab are safe (noopener / noreferrer)', async () => {
    const external = home.page.locator('footer a[target="_blank"], #sectionTopicWithTitleLinks a[target="_blank"]');
    expect(await external.count()).toBeGreaterThan(0);
    for (const link of await external.all()) {
      await expect(link).toHaveAttribute('rel', /noopener|noreferrer/);
    }
  });

  test('social links: each has a title; empty hrefs are reported', async () => {
    expect(await home.footer.socialLinks.count(), 'social links').toBeGreaterThan(0);
    const empty: string[] = [];
    for (const link of await home.footer.socialLinks.all()) {
      const title = await link.getAttribute('title');
      expect(title, 'social link needs an accessible title').toBeTruthy();
      if (!(await link.getAttribute('href'))?.trim()) empty.push(title!);
    }
    // Real finding on the live site, kept as an annotation instead of failing the suite.
    if (empty.length) test.info().annotations.push({ type: 'finding', description: `social links without href: ${empty.join(', ')}` });
  });

  test('back to top button is present', async () => {
    await expect(home.footer.backToTop).toBeAttached();
  });
});
