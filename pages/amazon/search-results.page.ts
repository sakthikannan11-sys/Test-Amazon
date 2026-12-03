import { BasePage } from './base.page';

export class SearchResultsPage extends BasePage {
  readonly results = this.page.locator('[data-component-type="s-search-result"]');

  resultTitle(index = 0) {
    return this.results.nth(index).getByRole('heading', { level: 2 });
  }

  async openResult(index = 0): Promise<void> {
    const title = this.resultTitle(index);
    await title.scrollIntoViewIfNeeded();
    await title.click();
    await this.dismissOverlays();
    await this.assertNotBlocked();
  }
}
