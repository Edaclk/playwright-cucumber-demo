module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: ['src/**/*.ts'],
    paths: ['features/**/*.feature'],
    format: [
      'progress',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
      'allure-cucumberjs/reporter:reports/allure.log',
    ],
    formatOptions: {
      resultsDir: 'allure-results',
      snippetInterface: 'async-await',
    },
    retry: process.env.CI ? 1 : 0,
  },
};
