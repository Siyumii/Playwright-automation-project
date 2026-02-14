# Playwright UI Automation Framework

## Prerequisites

- Node.js installed - v22.17.0

## Installation

Initialize npm and install dependencies:

```
npm init -y
npm init Playwright@latest
```

## Browser Coverage

Tests run across all three major browser engines:

| Browser | Engine   |
| ------- | -------- |
| Chrome  | Chromium |
| Firefox | Gecko    |
| Safari  | WebKit   |

## Running Tests

Run all tests across all browsers:

```
npm test
```

View the HTML report after a run:

```
npm run test:report
```

## Project Structure

```
project/
├── pages/
│   └── CheckboxPage.ts                 # Page Object for checkboxes page
├── tests/
│   └── validateCheckboxes.spec.ts      # Test file
├── playwright.config.ts                # Playwright configuration
├── tsconfig.json                       # TypeScript configuration
├── README.md                           # Details about the project
└── package.json
```

## Design Choices

**Page Object Model** — All locators and interactions are encapsulated
inside page objects. Tests only describe what should validate.
This makes tests readable and easy to maintain.

**Cross Browser** — Tests run on Chromium, Firefox, and WebKit to ensure
consistent behavior across all major browsers.

**enableCheckbox** — Instead of blindly clicking, the method
checks the current state first and only acts if needed. This makes
tests adaptable to state changes.

**IsChecked** — This checks whether the checkbox is checked, and
return the status. (Whether it is checked/not)

**HTML Reporter** — Provides a clear visual report after every run
showing pass/fail status per browser, test duration, and failure
details.

## Future Improvement

Adding afterEach — Use afterEach to add logging info and screenshots after every test.
