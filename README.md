A live coding exercise for Senior QA Automation Engineer candidates. The repo contains a small React + Node.js web app and a scaffolded Playwright test suite. The candidate's objective is to implement a Page Object Model (POM) and write end-to-end tests against the app during the interview session.

Interviewers should focus on how the candidate approaches the task — how they read unfamiliar code, structure their POM, and reason about test coverage — rather than on whether every stretch goal is finished.

---

## Prerequisites

- Node.js 18+
- npm 9+

---

## Setup

Install all workspace dependencies from the repo root:

```bash
npm install
```

Install Playwright browsers (first time only):

```bash
npx playwright install --with-deps chromium
```

> Run this from the `tests/` directory, or prefix with `npm run` from the root once the workspace is linked.

---

## Running the app

Start both the React frontend (port 3000) and the Express API (port 4000) together:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

**Test credentials**

| Username | Password     |
|----------|--------------|
| `admin`  | `password123`|
| `user`   | `letmein`    |

---

## Running tests

Playwright auto-starts both servers before the suite runs, so no manual `npm run dev` is needed.

```bash
# Run all tests (headless)
npm run test

# Open Playwright UI mode (recommended during the exercise)
npm run test:ui
```

To run from the `tests/` workspace directly:

```bash
cd tests
npx playwright test
npx playwright test --ui
```

---

## Project structure

```
nebulous-ferret/
├── app/          # React + Vite + TypeScript frontend
├── server/       # Express mock API
└── tests/        # Playwright suite
    ├── pages/    # POM shells — candidate implements these
    ├── specs/    # Test files — candidate writes these
    └── fixtures/ # Shared test data
```

See `PROJECT.md` for the candidate exercise instructions.
