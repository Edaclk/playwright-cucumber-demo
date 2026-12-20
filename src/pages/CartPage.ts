import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly itemNames = this.page.locator('.cart_item .inventory_item_name');
  readonly checkoutButton = this.byTestId('checkout');

  async getItemNames(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
