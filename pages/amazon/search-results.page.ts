import { BasePage } from './base.page';

export class SearchResultsPage extends BasePage {
  readonly results = this.page.locator('[data-component-type="s-search-result"]');

  resultTitle(index = 0) {
    return this.results.nth(index).getByRole('heading', { level: 2 });
  }

  async openResult(index = 0): Promise<void> {
    const title = this.resultTitle(index);
    await title.scrollIntoViewIfNeeded();
    const href = await title.locator('xpath=ancestor::a[1]').getAttribute('href');
    if (!href) {
      throw new Error('Search result has no product link');
    }

    await this.page.goto(href);
    await this.dismissOverlays();
    await this.assertNotBlocked();
  }
}
