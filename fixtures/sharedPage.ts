import { Browser, BrowserContext, Page, TestInfo } from '@playwright/test';

/** A context and page for use across a whole spec file (beforeAll), for a slow page. Tests must not change page state. */
export async function openSharedPage(browser: Browser, testInfo: TestInfo): Promise<{ context: BrowserContext; page: Page }> {
  // Same settings as the built-in `page` (device, locale, timezone, ...).
  const context = await browser.newContext(testInfo.project.use);
  return { context, page: await context.newPage() };
}
