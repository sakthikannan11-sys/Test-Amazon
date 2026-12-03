import { expect, test } from '../../fixtures/amazon.fixture';

test.describe('Amazon cart', () => {
  test('opens the shopping cart from the header', async ({ homePage, cartPage, page }) => {
    await homePage.cartLink.click();

    await expect(page).toHaveURL(/\/cart|\/gp\/cart/i);
    await expect(cartPage.cartHeading).toBeVisible();
  });
});
