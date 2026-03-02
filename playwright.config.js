const config = {
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },
  reporter: 'html',
  use: {
    actionTimeout: 0,
    baseURL: 'https://en.wikipedia.org',
    trace: 'on-first-retry',
  },
};

module.exports = config;