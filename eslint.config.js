const js = require('@eslint/js')
const globals = require('globals')
const pluginCypress = require('eslint-plugin-cypress')

module.exports = [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.commonjs,
      },
    },
    rules: {
      'indent': ['error', 2],
      'linebreak-style': ['error', 'unix'],
      'quotes': ['error', 'single'],
      'semi': ['error', 'never'],
      'no-trailing-spaces': ['error'],
    },
  },
  {
    files: ['cypress/**/*.js'],
    ...pluginCypress.configs.recommended,
  },
  {
    files: ['cypress/**/*.js'],
    rules: {
      'cypress/no-force': 'error',
      'cypress/assertion-before-screenshot': 'error',
      'cypress/no-pause': 'error',
    },
  },
]
