import { amazonSearch } from '../../data/search.data';
import { expect, test } from '../../fixtures/amazon.fixture';

test.describe('Amazon add to cart', () => {
  test('searches for a wireless mouse and adds it to the cart', async ({
    homePage,
    searchResultsPage,
    productPage,
    cartPage,
  }) => {
    await homePage.search(amazonSearch.term);
    await expect(searchResultsPage.resultTitle(0)).toBeVisible();

    await searchResultsPage.openResult(0);
    await expect(productPage.title).toBeVisible();
    const productName = (await productPage.title.innerText()).trim();

    await productPage.addToCart();
    await cartPage.open();

    await expect(cartPage.itemTitles.first()).toContainText(productName.slice(0, 40));
  });
});
