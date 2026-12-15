import { Browser, BrowserContext, TestInfo } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { annotateIfBlocked } from './blocked';

/**
 * Opens the home page ONCE for a whole spec file (use in beforeAll).
 * gov.il is a live third-party site that blocks heavy traffic, so read-only section
 * tests share one page load instead of reloading the site for every test.
 * Tests that change state must restore it before they finish.
 */
export async function openSharedHome(browser: Browser, testInfo: TestInfo): Promise<{ context: BrowserContext; home: HomePage }> {
  const { baseURL, locale, timezoneId } = testInfo.project.use;
  const context = await browser.newContext({ baseURL, locale, timezoneId });
  const home = new HomePage(await context.newPage());
  await home.goto();
  return { context, home };
}

/** Shared pages get no automatic failure screenshot or block check, so do both by hand. */
export async function attachScreenshotOnFailure(home: HomePage, testInfo: TestInfo) {
  await annotateIfBlocked(home.page, testInfo);
  if (testInfo.status !== testInfo.expectedStatus) {
    await testInfo.attach('screenshot', { body: await home.page.screenshot(), contentType: 'image/png' });
  }
}
