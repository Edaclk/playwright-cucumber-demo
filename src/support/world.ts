import { IWorldOptions, World, setDefaultTimeout, setWorldConstructor } from '@cucumber/cucumber';
import type { APIRequestContext, APIResponse, BrowserContext, Page } from '@playwright/test';
import { config } from './config';
import { BookingClient } from '../api/BookingClient';

setDefaultTimeout(config.defaultTimeoutMs);

/**
 * Shared state for one scenario. Cucumber creates a fresh World for every scenario,
 * so scenarios never leak data into each other.
 */
export class CustomWorld extends World {
  // UI
  context!: BrowserContext;
  page!: Page;

  // API
  api!: APIRequestContext;
  bookings!: BookingClient;
  token?: string;
  bookingId?: number;
  response?: APIResponse;
  responseBody?: any;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);
