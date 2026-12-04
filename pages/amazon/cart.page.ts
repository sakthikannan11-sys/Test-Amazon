import { BasePage } from './base.page';

export class CartPage extends BasePage {
  readonly cartHeading = this.page.getByRole('heading', {
    name: /shopping cart|your amazon cart/i,
  });
  readonly itemTitles = this.page.locator('.sc-list-item .sc-product-title, .sc-list-item .a-truncate-full');

  async open(): Promise<void> {
    await this.page.locator('#nav-cart').click();
    await this.dismissOverlays();
    await this.assertNotBlocked();
    await this.cartHeading.waitFor({ state: 'visible' });
  }
}
