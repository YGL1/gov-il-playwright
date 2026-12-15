import { Page, TestInfo } from '@playwright/test';

/** True when gov.il's bot protection served its "Sorry, you have been blocked" page. */
export async function isBlockedBySite(page: Page): Promise<boolean> {
  try {
    const text = await page.locator('body').innerText({ timeout: 2_000 });
    return /you have been blocked|unable to access/i.test(text);
  } catch {
    return false; // page closed or not readable: can't tell
  }
}

/**
 * If a test failed because the site blocked us, say so in the report.
 * The test still fails (we never hide failures), but the cause is clear: not a code problem.
 */
export async function annotateIfBlocked(page: Page, testInfo: TestInfo): Promise<void> {
  if (testInfo.status === testInfo.expectedStatus) return;
  if (await isBlockedBySite(page)) {
    testInfo.annotations.push({
      type: 'blocked-by-site',
      description: 'gov.il served its "you have been blocked" page. Site-side block, not a test or code failure.',
    });
    console.warn(`\n⚠ BLOCKED BY SITE: "${testInfo.title}" failed because gov.il blocked automated access.\n`);
  }
}
