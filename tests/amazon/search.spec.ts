import { amazonSearch } from '../../data/search.data';
import { expect, test } from '../../fixtures/amazon.fixture';

test.describe('Amazon search', () => {
  test('shows product results for a search term', async ({ homePage, searchResultsPage }) => {
    await homePage.search(amazonSearch.term);

    await expect(searchResultsPage.results.first()).toBeVisible();
    await expect(searchResultsPage.resultTitle(0)).toBeVisible();
    await expect(searchResultsPage.resultTitle(0)).not.toHaveText(/^\s*$/);
  });
});
