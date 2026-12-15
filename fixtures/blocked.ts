import { Page, TestInfo } from '@playwright/test';

/** True when gov.il's bot protection served a block page or a CAPTCHA. */
export async function isBlockedBySite(page: Page): Promise<boolean> {
  try {
    const title = await page.title();
    const text = await page.locator('body').innerText({ timeout: 2_000 });
    return /Radware|Captcha/i.test(title) || /you have been blocked|unable to access|think that you are a bot|solve this captcha/i.test(text);
  } catch {
    return false;
  }
}

function markBlocked(testInfo: TestInfo): void {
  testInfo.annotations.push({
    type: 'blocked-by-site',
    description: 'gov.il served its "you have been blocked" page. Site-side block, not a test or code failure.',
  });
  console.warn(`\n⚠ BLOCKED BY SITE: "${testInfo.title}" failed because gov.il blocked automated access.\n`);
}

/** Throws a clear error (and tags the report) if the site blocked us. For use in beforeAll, where afterEach does not run. */
export async function throwIfBlocked(page: Page, testInfo: TestInfo): Promise<void> {
  if (await isBlockedBySite(page)) {
    markBlocked(testInfo);
    throw new Error('BLOCKED BY SITE: gov.il bot protection (block page / CAPTCHA). Not a test or code failure.');
  }
}

/** Marks a failed test in the report when the cause was the site blocking us (it still fails). */
export async function annotateIfBlocked(page: Page, testInfo: TestInfo): Promise<void> {
  if (testInfo.status === testInfo.expectedStatus) return;
  if (await isBlockedBySite(page)) markBlocked(testInfo);
}
