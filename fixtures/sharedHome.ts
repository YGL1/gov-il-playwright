import { Browser, BrowserContext, Page, TestInfo } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { annotateIfBlocked } from './blocked';

/** Opens the home page once per spec file (beforeAll), since the live site blocks heavy traffic. Tests must restore any state they change. */
export async function openSharedHome(browser: Browser, testInfo: TestInfo): Promise<{ context: BrowserContext; home: HomePage }> {
  const { baseURL, locale, timezoneId } = testInfo.project.use;
  const context = await browser.newContext({ baseURL, locale, timezoneId });
  const home = new HomePage(await context.newPage());
  await home.goto();
  return { context, home };
}

/** Shared pages get no automatic screenshot or block check: do both here. */
export async function attachScreenshotOnFailure(page: Page, testInfo: TestInfo) {
  await annotateIfBlocked(page, testInfo);
  if (testInfo.status !== testInfo.expectedStatus) {
    await testInfo.attach('screenshot', { body: await page.screenshot(), contentType: 'image/png' });
  }
}
