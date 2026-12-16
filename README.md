# Cypress E2E Tests - SauceDemo

Software Testing Lab, Part B: End-to-End (E2E) testing using Cypress on https://www.saucedemo.com

## Project Structure

```
cypress/
  e2e/
    task1/   -> Task 1: UI functional tests (login, navigation, form)
    task2/   -> Task 2: assertions, aliases, custom commands
  support/
    commands.js  -> custom commands (cy.login)
    e2e.js       -> loads commands.js before every test
cypress.config.js
package.json
```

Task 1 and Task 2 test files are kept in separate folders.

## Prerequisites

- Node.js (v18 or newer)
- Internet connection (tests run on the live website)

## Setup

```bash
git clone https://github.com/amnatahirr/sp23-bse-038-part-B-
npm install
```

## Test Credentials

SauceDemo shows these on its login page:
- Username: `standard_user`
- Password: `secret_sauce`

---

## Task 1: UI Test Suite (Functional Testing)

| File | Tests |
|------|-------|
| `task1/login.cy.js` | Valid login, wrong password error, empty fields validation, logout (bonus) |
| `task1/navigation.cy.js` | Cart page navigation, two pages in sequence, visibility check (bonus), sort dropdown (bonus) |
| `task1/form.cy.js` | Checkout form: fill, submit and assert order confirmation |

Commands used: `cy.visit()`, `cy.get()`, `cy.contains()`, `cy.url()`, `.type()`, `.click()`, `.select()`, `.should()`, `cy.screenshot()`.

**Run Task 1:**

```bash
npx cypress run --spec "cypress/e2e/task1/**/*"
```

---

## Task 2: Assertions, Aliases & Custom Commands

| File | What it covers |
|------|----------------|
| `task2/assertions.cy.js` | Assertion types (`be.visible`, `have.text`, `have.attr`), negative assertion (`not.exist`), alias using `.as()` and `cy.get('@alias')`, `beforeEach` hook |
| `task2/customCommand.cy.js` | Custom command `cy.login()` (defined in `support/commands.js`) used instead of repeating login steps |

**Custom command:** `cy.login(username, password)` fills the username and password and clicks the login button. If no arguments are given, it uses the default `standard_user` / `secret_sauce`. It is defined in `cypress/support/commands.js` and loaded through `cypress/support/e2e.js`.

**Run Task 2:**

```bash
npx cypress run --spec "cypress/e2e/task2/**/*"
```

---

## How to Run All Tests

Headless mode (runs in the terminal):

```bash
npx cypress run
```

Interactive mode (opens the Cypress window):

```bash
npx cypress open
```

Select **E2E Testing**, choose a browser, then click a spec file to run it.

Run a single file:

```bash
npx cypress run --spec cypress/e2e/task1/login.cy.js
```

## Screenshots

Screenshots taken with `cy.screenshot()` are saved in `cypress/screenshots/`, inside a folder named after each spec file.