import { BasePage } from './base.page';

export class HomePage extends BasePage {
  readonly searchInput = this.page.locator('#twotabsearchtextbox');
  readonly searchButton = this.page.locator('#nav-search-submit-button');
  readonly cartLink = this.page.locator('#nav-cart');
  readonly logo = this.page.locator('#nav-logo-sprites');

  async open(): Promise<void> {
    await this.page.goto('/');
    await this.dismissOverlays();
    await this.assertNotBlocked();
    await this.searchInput.waitFor({ state: 'visible' });
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
    await this.dismissOverlays();
    await this.assertNotBlocked();
  }
}
