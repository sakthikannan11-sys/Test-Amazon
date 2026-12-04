import { test as base } from '@playwright/test';
import { CartPage } from '../pages/amazon/cart.page';
import { HomePage } from '../pages/amazon/home.page';
import { ProductPage } from '../pages/amazon/product.page';
import { SearchResultsPage } from '../pages/amazon/search-results.page';



type AmazonFixtures = {
  homePage: HomePage;
  searchResultsPage: SearchResultsPage;
  productPage: ProductPage;
  cartPage: CartPage;
};

export const test = base.extend<AmazonFixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await use(homePage);
  },
  searchResultsPage: async ({ page }, use) => {
    await use(new SearchResultsPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

export { expect } from '@playwright/test';
