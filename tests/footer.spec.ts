import { test, expect, realHref } from '../fixtures';

// Checked by structure and attributes, not exact texts. Links are not clicked through (live site).
test.describe('gov.il home page - footer', () => {
  test('footer has titled link columns', async ({ homePage: home }) => {
    await expect(home.footer.columnHeadings.first()).toBeAttached({ timeout: 30_000 }); // footer renders late
    expect(await home.footer.columnHeadings.count(), 'footer column headings').toBeGreaterThan(1);
    for (const heading of await home.footer.columnHeadings.all()) {
      await expect(heading).not.toBeEmpty();
    }
    expect(await home.footer.columnLinks.count(), 'footer links').toBeGreaterThan(0);
  });

  test('every column link has text and a real href', async ({ homePage: home }) => {
    await expect(home.footer.columnLinks.first()).toBeAttached({ timeout: 30_000 }); // fails if none; all() alone would pass
    for (const link of await home.footer.columnLinks.all()) {
      const href = (await link.getAttribute('href'))?.trim();
      const name = (await link.innerText()).trim();
      expect(name, 'link has visible text').not.toBe('');
      expect(href, `"${name}" needs an href`).toMatch(realHref);
    }
  });

  test('accessibility statement (required by law) is linked', async ({ homePage: home }) => {
    await expect(home.footer.accessibilityStatement.first()).toBeAttached();
  });

  test('links that open a new tab are safe (noopener / noreferrer)', async ({ homePage: home }) => {
    await expect(home.footer.columnLinks.first()).toBeAttached({ timeout: 30_000 }); // footer renders late
    const external = home.newTabLinks;
    expect(await external.count()).toBeGreaterThan(0);
    for (const link of await external.all()) {
      await expect(link).toHaveAttribute('rel', /noopener|noreferrer/);
    }
  });

  test('social links: each has a title; empty hrefs are reported', async ({ homePage: home }) => {
    await expect(home.footer.socialLinks.first()).toBeAttached({ timeout: 30_000 }); // footer renders late
    expect(await home.footer.socialLinks.count(), 'social links').toBeGreaterThan(0);
    const empty: string[] = [];
    for (const link of await home.footer.socialLinks.all()) {
      const title = await link.getAttribute('title');
      expect(title, 'social link needs an accessible title').toBeTruthy();
      if (!(await link.getAttribute('href'))?.trim()) empty.push(title!);
    }
    // A finding on the live site: annotate, don't fail.
    if (empty.length) test.info().annotations.push({ type: 'finding', description: `social links without href: ${empty.join(', ')}` });
  });

  test('back to top button is present', async ({ homePage: home }) => {
    await expect(home.footer.backToTop).toBeAttached();
  });
});
