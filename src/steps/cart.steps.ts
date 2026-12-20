import { DataTable, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

When('I add {string} to the cart', async function (this: CustomWorld, product: string) {
  await new InventoryPage(this.page).addToCart(product);
});

When('I remove {string} from the cart', async function (this: CustomWorld, product: string) {
  await new InventoryPage(this.page).removeFromCart(product);
});

Then('the cart badge should show {int}', async function (this: CustomWorld, count: number) {
  await expect(new InventoryPage(this.page).cartBadge).toHaveText(String(count));
});

Then('the cart badge should not be visible', async function (this: CustomWorld) {
  await expect(new InventoryPage(this.page).cartBadge).toHaveCount(0);
});

When('I open the cart', async function (this: CustomWorld) {
  await new InventoryPage(this.page).openCart();
  await expect(this.page).toHaveURL(/cart\.html/);
});

Then('the cart should contain:', async function (this: CustomWorld, table: DataTable) {
  const expected = table.raw().map((row) => row[0]);
  const actual = await new CartPage(this.page).getItemNames();
  expect(actual).toEqual(expected);
});

When('I go to checkout', async function (this: CustomWorld) {
  await new CartPage(this.page).checkout();
});

When(
  'I enter my details {string} {string} {string}',
  async function (this: CustomWorld, firstName: string, lastName: string, postalCode: string) {
    await new CheckoutPage(this.page).fillDetails(firstName, lastName, postalCode);
  },
);

When('I continue to the overview', async function (this: CustomWorld) {
  await new CheckoutPage(this.page).continue();
});

Then('the item total should be {string}', async function (this: CustomWorld, total: string) {
  await expect(new CheckoutPage(this.page).itemTotal).toHaveText(`Item total: ${total}`);
});

When('I finish the order', async function (this: CustomWorld) {
  await new CheckoutPage(this.page).finish();
});

Then('I should see the order confirmation {string}', async function (this: CustomWorld, message: string) {
  await expect(new CheckoutPage(this.page).completeHeader).toHaveText(message);
});

Then('I should see the checkout error {string}', async function (this: CustomWorld, message: string) {
  await expect(new CheckoutPage(this.page).error).toHaveText(message);
});
