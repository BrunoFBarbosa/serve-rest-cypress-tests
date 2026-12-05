# ServeRest — Cypress API & E2E Test Automation

[![Cypress tests](https://github.com/BrunoFBarbosa/serve-rest-cypress-tests/actions/workflows/cypress.yml/badge.svg?branch=master)](https://github.com/BrunoFBarbosa/serve-rest-cypress-tests/actions/workflows/cypress.yml)

Automated test suite for [ServeRest](https://serverest.dev/), a public e-commerce API with a React frontend ([front.serverest.dev](https://front.serverest.dev)).
It covers **10 risk-prioritized scenarios**: 5 API and 5 frontend end-to-end (E2E). All are written with Cypress.

## Prerequisites

To run this project, you will need:

- [Git](https://git-scm.com/downloads)
- [NodeJS](https://nodejs.org/en/) **22.13 or newer** (an active LTS version is recommended; required by Cypress 16 and ESLint 10)
- Internet access: the tests run against the public ServeRest environment

## Installation

### Clone the repository

```
git clone https://github.com/BrunoFBarbosa/serve-rest-cypress-tests.git
```

### Dependencies

To install the dependencies, run `npm install` in the project root folder.

```
cd serve-rest-cypress-tests/
npm install
```

To confirm that the Cypress binary was installed correctly, run:

```
npx cypress verify
```

## Running The Tests

### Environment Setup

The `.env` file is not versioned. Copy the example file to a file named exactly `.env` in the project's root folder:

```
cp .env.example .env
```

It contains the URLs for the application:

```
BASE_URL='https://front.serverest.dev'
BASE_API_URL='https://serverest.dev'
```

### Running the tests in interactive mode (Cypress App)

Use `npm run cy:open` (or `npx cypress open`) to open the Cypress App and choose which tests to run.

### Running the tests in headless mode (CLI)

| Command            | What it does              |
|--------------------|---------------------------|
| `npm test`         | Runs all tests            |
| `npm run test:api` | Runs only the API tests   |
| `npm run test:ui`  | Runs only the UI tests    |

You can specify a browser by passing the `-b` flag after `--`:

```
npm test -- -b firefox
```

### Linting

Use `npm run lint` to check the code style and `npm run lint:fix` to fix it automatically.

## Troubleshooting

- **`Cypress is not installed` / `Cypress binary is missing`**: newer npm versions may block the Cypress `postinstall` script, which downloads the Cypress binary. Allow it and install the binary manually:

  ```
  npm install-scripts approve cypress
  npx cypress install
  ```

- **`baseUrl` / `api_url` is empty or `undefined`**: the `.env` file is missing or has empty values. See [Environment Setup](#environment-setup).
- **Tests fail with timeouts or 5xx errors**: the tests depend on the public ServeRest environment and create users and products on every run. Check that [serverest.dev](https://serverest.dev) and [front.serverest.dev](https://front.serverest.dev) are up.

## Test scenarios

Scenarios were chosen by **risk**: how likely a defect is and how much damage it would do to the business (security, money/stock, data integrity, main purchase flow). Since the challenge was to automate only 10 tests, UI and API, the strategy was to cover as much of the application as possible.


| ID     | Scenario                                      |
|--------|-----------------------------------------------|
| API-01 | User created successfully                     |
| API-02 | New product created successfully              |
| API-03 | Product deletion                              |
| API-04 | Purchase completed successfully               |
| API-05 | Purchase cancelled successfully               |
| UI-01  | Login successfully                            |
| UI-02  | Not able to login with invalid credentials    |
| UI-03  | Admin login successfully                      |
| UI-04  | Search for a product and add to shopping list |
| UI-05  | Search for a non-existent product             |

These tests cover most of the application's happy path from a user's perspective. They guarantee user creation, product management (creation and deletion), login, searching for a product and adding it to the shopping list, and completing and cancelling a purchase. It is also important to note that it is not possible to complete/cancel the purchase via UI, since the page is still under construction. That is why tests API-04 and API-05 were implemented, and they play an important role in the test suite.

## Continuous Integration

The GitHub Actions workflow (`.github/workflows/cypress.yml`) runs on every push to `master`, on pull requests and manually. It runs the lint first and then the API and UI suites in parallel on Chrome. Screenshots of failed tests are uploaded as artifacts.

## Project structure

```
.
├── .github/workflows/cypress.yml   # CI: lint + API and UI suites in parallel
├── cypress/
│   ├── e2e/
│   │   ├── api/                    # API-01 … API-05
│   │   └── ui/                     # UI-01 … UI-05
│   ├── pages/                      # Page Objects
│   └── support/
│       ├── factories/              # test data builders (Faker)
│       ├── commands.js             # custom Cypress commands
│       └── e2e.js                  # global hooks
├── .env.example                    # environment URLs template (copy to .env)
├── .gitignore                      # files to be ignored by git
├── cypress.config.js               # base URLs, timeouts, env
├── eslint.config.js                # eslint configuration
├── jsconfig.json                   # editor IntelliSense for Cypress
├── package.json                    # dependencies and npm scripts
└── README.md                       # Project's readme
```
