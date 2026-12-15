import { BrowserContext } from '@playwright/test';
import { test, expect } from '../fixtures';
import { openSharedHome, attachScreenshotOnFailure } from '../fixtures/sharedHome';
import { HomePage } from '../pages/HomePage';

const COLUMNS: Record<string, string[]> = {
  'מידע שימושי': ['נתוני גלישה', 'שירותי הממשלה', 'משרדים וגופי ממשלה', 'פרטי קשר משרדי הממשלה'],
  'תמיכה': ['למענה אנושי בצ\'אט- מוקד 1299', 'מוקד מענה ממשלתי מרכזי', 'פנייה לאבטחת מידע', 'הצהרת נגישות'],
  'מידע נוסף': ['אודות האתר', 'מפת האתר', 'תנאי שימוש'],
};

// Footer links are checked by their attributes only (no clicking through all of them),
// to stay gentle with the live site.
test.describe('gov.il home page - footer', () => {
  let context: BrowserContext;
  let home: HomePage;

  test.beforeAll(async ({ browser }, testInfo) => {
    ({ context, home } = await openSharedHome(browser, testInfo));
  });
  test.afterEach(async ({}, testInfo) => attachScreenshotOnFailure(home, testInfo));
  test.afterAll(async () => context.close());

  test('three columns with the expected links', async () => {
    for (const [heading, links] of Object.entries(COLUMNS)) {
      await expect(home.footer.columnHeading(heading)).toBeAttached();
      for (const name of links) {
        await expect(home.footer.link(name), `"${name}" under "${heading}"`).toHaveCount(1);
      }
    }
    await expect(home.footer.columnLinks).toHaveCount(Object.values(COLUMNS).flat().length);
  });

  test('every column link has a real href', async () => {
    for (const link of await home.footer.columnLinks.all()) {
      const href = (await link.getAttribute('href'))?.trim();
      const name = (await link.innerText()).trim();
      expect(name, 'link has visible text').not.toBe('');
      expect(href, `"${name}" needs an href`).toMatch(/^(\/|https?:\/\/)/);
    }
  });

  test('links that open a new tab are safe (noopener / noreferrer)', async () => {
    const external = home.page.locator('footer a[target="_blank"], #sectionTopicWithTitleLinks a[target="_blank"]');
    expect(await external.count()).toBeGreaterThan(0);
    for (const link of await external.all()) {
      await expect(link).toHaveAttribute('rel', /noopener|noreferrer/);
    }
  });

  test('social links: each has a title; empty hrefs are reported', async () => {
    await expect(home.footer.socialLinks).toHaveCount(5);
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
