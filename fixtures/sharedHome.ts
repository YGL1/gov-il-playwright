import { Browser, BrowserContext, Page, TestInfo, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { annotateIfBlocked } from './blocked';

/** Opens the home page once per spec file (beforeAll), for flows that are slow to reach. Tests must not change page state. */
export async function openSharedHome(browser: Browser, testInfo: TestInfo): Promise<{ context: BrowserContext; home: HomePage }> {
  // Same settings as the built-in `page` (device, locale, timezone, ...).
  const context = await browser.newContext(testInfo.project.use);
  try {
    const home = new HomePage(await context.newPage());
    const response = await home.goto();
    expect(response?.ok(), 'home page should return a 2xx status').toBeTruthy();
    return { context, home };
  } catch (error) {
    await context.close();
    throw error;
  }
}

/** Shared pages get no automatic screenshot or block check: do both here. */
export async function attachScreenshotOnFailure(page: Page, testInfo: TestInfo) {
  await annotateIfBlocked(page, testInfo);
  if (testInfo.status !== testInfo.expectedStatus) {
    await testInfo.attach('screenshot', { body: await page.screenshot(), contentType: 'image/png' });
  }
}
