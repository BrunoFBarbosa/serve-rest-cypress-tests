const { defineConfig } = require('cypress')
require('dotenv/config')

module.exports = defineConfig({
  e2e: {
    video: false,
    watchForFileChanges: false,
    viewportWidth: 1900,
    viewportHeight: 1200,
    experimentalRunAllSpecs: true,
    setupNodeEvents(on, config) {

      config.baseUrl = process.env.BASE_URL
      config.expose = {
        api_url: process.env.BASE_API_URL,
      }

      return config
    },
  },
})
