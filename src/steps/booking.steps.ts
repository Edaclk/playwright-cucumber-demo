import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { buildBooking } from '../api/BookingClient';
import { config } from '../support/config';

async function storeResponse(world: CustomWorld, response: CustomWorld['response']) {
  world.response = response;
  const text = await response!.text();
  try {
    world.responseBody = JSON.parse(text);
  } catch {
    world.responseBody = text;
  }
}

Given('I am authenticated as admin', async function (this: CustomWorld) {
  const response = await this.bookings.createToken(config.api.username, config.api.password);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.token, 'auth token should be returned').toBeTruthy();
  this.token = body.token;
});

Given(
  'a booking exists for {string} {string}',
  async function (this: CustomWorld, firstname: string, lastname: string) {
    const response = await this.bookings.create(buildBooking({ firstname, lastname }));
    expect(response.status()).toBe(200);
    this.bookingId = (await response.json()).bookingid;
  },
);

When(
  'I create a booking for {string} {string} with total price {int}',
  async function (this: CustomWorld, firstname: string, lastname: string, totalprice: number) {
    await storeResponse(this, await this.bookings.create(buildBooking({ firstname, lastname, totalprice })));
    this.bookingId = this.responseBody?.bookingid;
  },
);

When('I get the booking', async function (this: CustomWorld) {
  await storeResponse(this, await this.bookings.get(this.bookingId!));
});

When('I update the booking total price to {int}', async function (this: CustomWorld, totalprice: number) {
  const current = await (await this.bookings.get(this.bookingId!)).json();
  await storeResponse(this, await this.bookings.update(this.bookingId!, { ...current, totalprice }, this.token));
});

When(
  'I try to update the booking total price to {int} without a token',
  async function (this: CustomWorld, totalprice: number) {
    await storeResponse(this, await this.bookings.update(this.bookingId!, buildBooking({ totalprice })));
  },
);

When('I delete the booking', async function (this: CustomWorld) {
  await storeResponse(this, await this.bookings.delete(this.bookingId!, this.token));
});

Then('the response status should be {int}', async function (this: CustomWorld, status: number) {
  expect(this.response!.status()).toBe(status);
});

Then('the response should contain a booking id', async function (this: CustomWorld) {
  expect(typeof this.responseBody.bookingid).toBe('number');
});

Then(
  'the created booking should belong to {string} {string}',
  async function (this: CustomWorld, firstname: string, lastname: string) {
    expect(this.responseBody.booking).toMatchObject({ firstname, lastname });
  },
);

Then('the booking first name should be {string}', async function (this: CustomWorld, firstname: string) {
  expect(this.responseBody.firstname).toBe(firstname);
});

Then('the booking total price should be {int}', async function (this: CustomWorld, totalprice: number) {
  expect(this.responseBody.totalprice).toBe(totalprice);
});

Then('the booking should have valid dates', async function (this: CustomWorld) {
  const { checkin, checkout } = this.responseBody.bookingdates;
  expect(checkin).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect(checkout).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect(new Date(checkout).getTime()).toBeGreaterThan(new Date(checkin).getTime());
});

Then('the booking should no longer exist', async function (this: CustomWorld) {
  const response = await this.bookings.get(this.bookingId!);
  expect(response.status()).toBe(404);
});
