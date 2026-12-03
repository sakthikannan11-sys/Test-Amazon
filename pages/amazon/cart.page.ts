import { BasePage } from './base.page';

export class CartPage extends BasePage {
  readonly cartHeading = this.page.getByRole('heading', {
    name: /shopping cart|your amazon cart/i,
  });
}
