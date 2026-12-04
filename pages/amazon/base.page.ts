import { Locator, Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  protected async clickIfVisible(locator: Locator, timeout = 2500): Promise<void> {
    try {
      await locator.waitFor({ state: 'visible', timeout });
      await locator.click();
    } catch {
      // Overlay is not on the page.
    }
  }

  async dismissOverlays(): Promise<void> {
    await this.clickIfVisible(this.page.getByRole('button', { name: /continue shopping/i }));
    await this.clickIfVisible(this.page.getByRole('button', { name: /^dismiss$/i }));
    await this.clickIfVisible(this.page.locator('#sp-cc-accept'));
  }

  async assertNotBlocked(): Promise<void> {
    const captchaInput = this.page.locator('#captchacharacters');
    const humanCheck = this.page.getByRole('checkbox', { name: /i am human/i });
    const blocked =
      (await captchaInput.isVisible().catch(() => false)) ||
      (await humanCheck.isVisible().catch(() => false));
    if (blocked) {
      throw new Error('Amazon asked for a human check, so this session cannot continue.');
    }
  }
}
