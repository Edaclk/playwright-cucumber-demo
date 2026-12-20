// Central test configuration. Every value can be overridden with an environment variable.
// The credentials below are the public demo accounts published by the test sites themselves.
export const config = {
  uiBaseUrl: process.env.UI_BASE_URL ?? 'https://www.saucedemo.com',
  apiBaseUrl: process.env.API_BASE_URL ?? 'https://restful-booker.herokuapp.com',
  headless: process.env.HEADLESS !== 'false',
  slowMo: Number(process.env.SLOW_MO ?? 0),
  defaultTimeoutMs: 30_000,
  ui: {
    password: process.env.UI_PASSWORD ?? 'secret_sauce',
  },
  api: {
    username: process.env.API_USERNAME ?? 'admin',
    password: process.env.API_PASSWORD ?? 'password123',
  },
};
