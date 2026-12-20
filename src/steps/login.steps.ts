import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { config } from '../support/config';

Given('I am on the login page', async function (this: CustomWorld) {
  await new LoginPage(this.page).open();
});

Given('I am logged in as {string}', async function (this: CustomWorld, username: string) {
  const login = new LoginPage(this.page);
  await login.open();
  await login.login(username, config.ui.password);
  await expect(new InventoryPage(this.page).title).toHaveText('Products');
});

When('I log in as {string}', async function (this: CustomWorld, username: string) {
  await new LoginPage(this.page).login(username, config.ui.password);
});

When(
  'I log in with username {string} and password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    await new LoginPage(this.page).login(username, password);
  },
);

Then('I should see the products page', async function (this: CustomWorld) {
  await expect(this.page).toHaveURL(/inventory\.html/);
  await expect(new InventoryPage(this.page).title).toHaveText('Products');
});

Then('I should see the login error {string}', async function (this: CustomWorld, message: string) {
  await expect(new LoginPage(this.page).error).toHaveText(message);
});
