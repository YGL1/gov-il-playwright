import { Page, Locator } from '@playwright/test';

/** Floating government AI assistant. Tests only open/close it, never send messages. */
export class ChatWidget {
  readonly openButton: Locator;
  readonly dialog: Locator;
  readonly closeButton: Locator;
  readonly input: Locator;

  constructor(page: Page) {
    this.openButton = page.getByRole('button', { name: 'עוזר ה-AI הממשלתי' });
    this.dialog = page.getByRole('dialog');
    this.closeButton = this.dialog.getByRole('button', { name: /סגירת צ.אט/ });
    this.input = this.dialog.getByRole('textbox');
  }
}
