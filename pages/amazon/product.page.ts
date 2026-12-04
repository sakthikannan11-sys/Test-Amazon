import { BasePage } from './base.page';

export class ProductPage extends BasePage {
  readonly title = this.page.locator('span#productTitle');
  readonly addToCartButton = this.page.locator('#add-to-cart-button').first();
  readonly cartCount = this.page.locator('#nav-cart-count');

  async addToCart(): Promise<void> {
    await this.title.waitFor({ state: 'visible' });
    await this.addToCartButton.scrollIntoViewIfNeeded();
    await this.addToCartButton.click();
    await this.clickIfVisible(
      this.page.locator('#attachSiNoCoverage, input[aria-labelledby="attachSiNoCoverage-announce"]'),
      4000,
    );
    await this.dismissOverlays();
    await this.assertNotBlocked();
    await this.page
      .getByText(/added to cart/i)
      .or(this.cartCount.filter({ hasText: /^[1-9]/ }))
      .first()
      .waitFor({ state: 'visible' });
  }
}
