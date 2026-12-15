import { BrowserContext } from '@playwright/test';
import { test, expect } from '../fixtures';
import { openSharedHome, attachScreenshotOnFailure } from '../fixtures/sharedHome';
import { HomePage } from '../pages/HomePage';
import { he } from '../locale/he';

// All tests share ONE page load (see fixtures/sharedHome.ts). Tests that click things restore the state.
test.describe('gov.il home page - sections', () => {
  let context: BrowserContext;
  let home: HomePage;

  test.beforeAll(async ({ browser }, testInfo) => {
    ({ context, home } = await openSharedHome(browser, testInfo));
  });
  test.afterEach(async ({}, testInfo) => attachScreenshotOnFailure(home.page, testInfo));
  test.afterAll(async () => context.close());

  test('hero: search box and suggested questions', { tag: '@smoke' }, async () => {
    await expect(home.searchInput).toBeVisible();
    await expect(home.searchInput).toBeEditable();
    // The questions themselves are editorial content that changes: check only that there are some.
    await expect(home.popularQuestions.chips.first()).toBeVisible(); // chips render late; count() does not auto-wait
    expect(await home.popularQuestions.chips.count(), 'at least one suggested question').toBeGreaterThan(0);
    for (const chip of await home.popularQuestions.chips.all()) {
      await expect(chip).toBeVisible();
      await expect(chip).not.toBeEmpty();
    }
  });

  test('stats: each number is positive and has a label', async () => {
    expect(await home.stats.values.count(), 'stats strip is shown').toBeGreaterThan(0);
    for (const value of await home.stats.values.all()) {
      // Values change over time: check shape and sign, never a fixed number or label text.
      const n = Number((await value.innerText()).replace(/,/g, ''));
      expect(n, 'stat should be a positive number').toBeGreaterThan(0);
      await expect(home.stats.labelOf(value)).not.toBeEmpty();
    }
  });

  test('life events: show more / show less toggles the grid', async () => {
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

  test('life events: every card has a title and a real link', async () => {
    const links = home.lifeEvents.root.locator('a[id^="lifeEvent_"]');
    expect(await links.count()).toBeGreaterThan(0);
    for (const link of await links.all()) {
      const href = await link.getAttribute('href');
      expect(href, 'life event link needs an href').toMatch(/^(\/|https:\/\/)/);
      await expect(link.getByRole('heading', { level: 3 })).not.toBeEmpty();
    }
  });

  test('important updates: heading and cards with links', async () => {
    await expect(home.updates.heading).toBeVisible();
    await expect(home.updates.cards).not.toHaveCount(0);
    for (const card of await home.updates.cards.all()) {
      await expect(card).toBeVisible();
      await expect(card).toHaveAttribute('href', /^(\/|https?:\/\/)\S+/);
      await expect(card.getByRole('heading', { level: 3 }).last()).not.toBeEmpty();
    }
  });

  test('news carousel: cards have date, title and link', async () => {
    await expect(home.news.heading).toBeVisible();
    expect(await home.news.cards.count(), 'more cards than fit on screen').toBeGreaterThan(4);
    for (const card of (await home.news.cards.all()).slice(0, 4)) {
      await expect(card.getByText(/^\d{2}\/\d{2}\/\d{2} \|/)).toBeVisible();
      await expect(card.getByRole('heading', { level: 3 })).not.toBeEmpty();
      await expect(card.getByRole('link')).toHaveAttribute('href', /^(\/|https?:\/\/)\S+/);
    }
  });

  test('news carousel: next / previous change the visible cards', async () => {
    const first = await home.news.visibleCardIndexes();
    expect(first.length, 'cards visible at start').toBeGreaterThan(0);

    await home.news.nextButton.click();
    await expect.poll(() => home.news.visibleCardIndexes(), { message: 'next should move the carousel' }).not.toEqual(first);

    await home.news.prevButton.click();
    await expect.poll(() => home.news.visibleCardIndexes(), { message: 'previous should move it back' }).toEqual(first);
  });

  test('AI assistant: opens and closes (no message is sent)', async () => {
    await home.chat.openButton.click();
    await expect(home.chat.dialog).toBeVisible();
    await expect(home.chat.input).toBeVisible();
    await home.chat.closeButton.click();
    await expect(home.chat.dialog).toBeHidden();
  });
});
