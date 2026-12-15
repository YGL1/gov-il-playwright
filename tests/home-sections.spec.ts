import { test, expect, realHref } from '../fixtures';
import { he } from '../locale/he';

test.describe('gov.il home page - sections', () => {
  test('hero: search box and suggested questions', { tag: '@smoke' }, async ({ homePage: home }) => {
    await expect(home.searchInput).toBeVisible();
    await expect(home.searchInput).toBeEditable();
    // Content changes: only check that some exist.
    await expect(home.popularQuestions.chips.first()).toBeVisible(); // renders late (count() doesn't wait)
    expect(await home.popularQuestions.chips.count(), 'at least one suggested question').toBeGreaterThan(0);
    for (const chip of await home.popularQuestions.chips.all()) {
      await expect(chip).toBeVisible();
      await expect(chip).not.toBeEmpty();
    }
  });

  test('stats: each number is positive and has a label', async ({ homePage: home }) => {
    await expect(home.stats.values.first()).toBeVisible(); // renders late (count() doesn't wait)
    expect(await home.stats.values.count(), 'stats strip is shown').toBeGreaterThan(0);
    for (const value of await home.stats.values.all()) {
      // Values change: check shape, not content.
      const n = Number((await value.innerText()).replace(/,/g, ''));
      expect(n, 'stat should be a positive number').toBeGreaterThan(0);
      await expect(home.stats.labelOf(value)).not.toBeEmpty();
    }
  });

  test('life events: show more / show less toggles the grid', async ({ homePage: home }) => {
    await expect(home.lifeEvents.heading).toBeVisible();
    await expect(home.lifeEvents.toggle).toHaveAttribute('aria-expanded', 'false');
    const collapsed = await home.lifeEvents.cards.count();
    expect(collapsed, 'some cards visible before expanding').toBeGreaterThan(0);

    await home.lifeEvents.toggle.click();
    await expect(home.lifeEvents.toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(home.lifeEvents.toggle).toHaveAccessibleName(he.home.lifeEventsShowLess);
    await expect.poll(() => home.lifeEvents.cards.count()).toBeGreaterThan(collapsed);

    // restore
    await home.lifeEvents.toggle.click();
    await expect(home.lifeEvents.toggle).toHaveAttribute('aria-expanded', 'false');
    await expect.poll(() => home.lifeEvents.cards.count()).toBe(collapsed);
  });

  test('life events: every card has a title and a real link', async ({ homePage: home }) => {
    // Visible cards only (hidden ones aren't in the accessibility tree).
    const links = home.lifeEvents.cards;
    await expect(links.first()).toBeVisible(); // renders late (count() doesn't wait)
    expect(await links.count()).toBeGreaterThan(0);
    for (const link of await links.all()) {
      const href = await link.getAttribute('href');
      expect(href, 'life event link needs an href').toMatch(realHref);
      await expect(link.getByRole('heading', { level: 3 })).not.toBeEmpty();
    }
  });

  test('important updates: heading and cards with links', async ({ homePage: home }) => {
    await expect(home.updates.heading).toBeVisible();
    await expect(home.updates.cards).not.toHaveCount(0);
    for (const card of await home.updates.cards.all()) {
      await expect(card).toBeVisible();
      await expect(card).toHaveAttribute('href', realHref);
      await expect(card.getByRole('heading', { level: 3 }).last()).not.toBeEmpty();
    }
  });

  test('news carousel: cards have date, title and link', async ({ homePage: home }) => {
    await expect(home.news.heading).toBeVisible();
    expect(await home.news.cards.count(), 'more cards than fit on screen').toBeGreaterThan(4);
    for (const card of (await home.news.cards.all()).slice(0, 4)) {
      await expect(card.getByText(/^\d{2}\/\d{2}\/\d{2} \|/)).toBeVisible();
      await expect(card.getByRole('heading', { level: 3 })).not.toBeEmpty();
      await expect(card.getByRole('link')).toHaveAttribute('href', realHref);
    }
  });

  test('news carousel: next / previous change the visible cards', async ({ homePage: home }) => {
    const first = await home.news.visibleCardIndexes();
    expect(first.length, 'cards visible at start').toBeGreaterThan(0);

    await home.news.nextButton.click();
    await expect.poll(() => home.news.visibleCardIndexes(), { message: 'next should move the carousel' }).not.toEqual(first);

    await home.news.prevButton.click();
    await expect.poll(() => home.news.visibleCardIndexes(), { message: 'previous should move it back' }).toEqual(first);
  });
});
