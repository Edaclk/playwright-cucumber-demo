import { After, AfterAll, Before, Status } from '@cucumber/cucumber';
import { Browser, chromium, request } from '@playwright/test';
import { config } from './config';
import { CustomWorld } from './world';
import { BookingClient } from '../api/BookingClient';

let browser: Browser | undefined;

// The browser is started only once, and only if a UI scenario actually runs.
async function getBrowser(): Promise<Browser> {
  if (!browser) {
    browser = await chromium.launch({ headless: config.headless, slowMo: config.slowMo });
  }
  return browser;
}

Before({ tags: '@ui' }, async function (this: CustomWorld) {
  const b = await getBrowser();
  this.context = await b.newContext({ baseURL: config.uiBaseUrl, viewport: { width: 1366, height: 768 } });
  this.page = await this.context.newPage();
});

Before({ tags: '@api' }, async function (this: CustomWorld) {
  this.api = await request.newContext({
    baseURL: config.apiBaseUrl,
    extraHTTPHeaders: { Accept: 'application/json' },
  });
  this.bookings = new BookingClient(this.api);
});

After(async function (this: CustomWorld, { result }) {
  // Attach a screenshot to the report when a UI scenario fails.
  if (result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    this.attach(screenshot, 'image/png');
  }
  // Attach the last API response body when an API scenario fails.
  if (result?.status === Status.FAILED && this.responseBody !== undefined) {
    this.attach(JSON.stringify(this.responseBody, null, 2), 'application/json');
  }
  await this.page?.close();
  await this.context?.close();
  await this.api?.dispose();
});

AfterAll(async () => {
  await browser?.close();
});
