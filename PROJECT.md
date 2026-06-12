

<!-- repo will be used as a live coding interview tool to evaluate a test automation engineer. Task will be to implement a basic Page Object Model and some basic tests. Main signal for interviewers will be how the candidate approaches the task and not about the complexity of the code itself - it should be somewhat straightforward and not have gotchas, etc-->

<!-- Simple UI -->
<!-- Beginnings Playwright / POM setup -->
<!-- LIVE coding exercise -->
<!-- we'll have a mock API for endpoints. Maybe a simple node server / express -->

# Live Coding Exercise: Playwright Page Object Model

Welcome! This exercise asks you to implement a POM-based test suite for a small web app using Playwright. There are no tricks — the goal is to see how you think and work, not to stump you.

Take a moment to orient yourself, then work through the steps below in order. The stretch goal is there if you have time, but the core login tests are the main focus.

---

## What's already set up

- **React app** — Login page + Dashboard with a TodoList, running on port `3000`
- **Mock API** — Express server on port `4000`
- **`tests/playwright.config.ts`** — already configured with `baseURL` and auto-start for both servers
- **`tests/pages/`** — POM shells (`BasePage.ts`, `LoginPage.ts`, `DashboardPage.ts`) with class stubs and `TODO` comments showing where to add things
- **`tests/fixtures/testData.ts`** — `VALID_USER` and `INVALID_USER` credentials ready to import
- **`tests/specs/`** — empty, this is where you write your test files

---

## Steps

- [ ] **1. Get oriented**
  - Open the app in a browser at `http://localhost:3000` and click around — note the login form fields, error states, and what the dashboard looks like after a successful login
  - Skim `tests/pages/LoginPage.ts` and `DashboardPage.ts` to see what structure is expected
  - Skim `tests/fixtures/testData.ts` to see the credentials you'll be working with

- [ ] **2. Implement `LoginPage.ts`**
  - Add locators for the username field, password field, submit button, and error message (follow the `TODO` comments)
  - Implement a `login(username, password)` method that fills the form and submits it
  - Any shared navigation helpers belong in `BasePage.ts` if it makes sense to put them there

- [ ] **3. Write login test specs in `tests/specs/`**
  - Create a new spec file (e.g. `login.spec.ts`)
  - Import `LoginPage` and `testData`
  - **Happy path:** log in with `VALID_USER` and assert you land on the dashboard
  - **Invalid credentials:** log in with `INVALID_USER` and assert the error message is visible

- [ ] **4. Stretch — Dashboard & TodoList**
  - Implement `DashboardPage.ts` locators and methods (follow the `TODO` comments)
  - Write a spec that logs in, then exercises the TodoList — add a todo item, verify it appears in the list

---

## Tips

- Run tests with `npx playwright test` from the `tests/` directory (or whatever script is in `package.json`)
- Playwright docs are fair game — use whatever resources you normally would
- Don't overthink the selectors; readable and reliable beats clever
- Ask questions if something seems broken or unclear — this is a conversation, not an exam