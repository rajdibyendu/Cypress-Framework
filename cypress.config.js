const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/results',
    overwrite: false,
    html: false,
    json: true
  },
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      on('task', {
        log(msg) {
          return msg
        },
        cal({ a, b }) {
          const sum = a + b
          return sum
        }
      })
    },
    baseUrl: "https://practicetestautomation.com/", //It used when same base url for all region, otherwise use env
    env: {
      qa: {
        url: "https://practicetestautomation.com/practice-test-login",
        regionName: "qa"  //we can get this qa value, to find which fixture file will run, fixture name must be 'qa' word

      }
    }
  },
});
