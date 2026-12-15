import { Browser, BrowserContext, Page, TestInfo } from '@playwright/test';
import { annotateIfBlocked } from './blocked';

/** A context and page for use across a whole spec file (beforeAll), for a slow page. Tests must not change page state. */
export async function openSharedPage(browser: Browser, testInfo: TestInfo): Promise<{ context: BrowserContext; page: Page }> {
  // Same settings as the built-in `page` (device, locale, timezone, ...).
  const context = await browser.newContext(testInfo.project.use);
  return { context, page: await context.newPage() };
}

/** Shared pages get no automatic screenshot or block check: do both here. */
export async function attachScreenshotOnFailure(page: Page, testInfo: TestInfo) {
  await annotateIfBlocked(page, testInfo);
  if (testInfo.status !== testInfo.expectedStatus) {
    await testInfo.attach('screenshot', { body: await page.screenshot(), contentType: 'image/png' });
  }
}
