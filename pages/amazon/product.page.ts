import { BasePage } from './base.page';

export class ProductPage extends BasePage {
  readonly title = this.page.locator('#productTitle');
  readonly addToCartButton = this.page.locator('#add-to-cart-button');
}
