import { Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { InventoryPage } from '../pages/InventoryPage';

When('I sort products by {string}', async function (this: CustomWorld, label: string) {
  await new InventoryPage(this.page).sortBy(label);
});

Then('the product prices should be in ascending order', async function (this: CustomWorld) {
  const prices = await new InventoryPage(this.page).getPrices();
  expect(prices.length).toBeGreaterThan(1);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

Then('the product prices should be in descending order', async function (this: CustomWorld) {
  const prices = await new InventoryPage(this.page).getPrices();
  expect(prices.length).toBeGreaterThan(1);
  expect(prices).toEqual([...prices].sort((a, b) => b - a));
});

Then('the product names should be in descending order', async function (this: CustomWorld) {
  const names = await new InventoryPage(this.page).getNames();
  expect(names.length).toBeGreaterThan(1);
  expect(names).toEqual([...names].sort().reverse());
});
