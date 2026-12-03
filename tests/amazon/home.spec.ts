import { expect, test } from '../../fixtures/amazon.fixture';

test.describe('Amazon home', () => {
  test('shows search and the cart', async ({ homePage, page }) => {
    await expect(page).toHaveURL(/amazon\.in/);
    await expect(homePage.logo).toBeVisible();
    await expect(homePage.searchInput).toBeVisible();
    await expect(homePage.searchInput).toBeEditable();
    await expect(homePage.cartLink).toBeVisible();
  });
});
