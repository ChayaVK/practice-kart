# Practice Kart

A small shop with Playwright tests in TypeScript.

## Commands
- `npm start` - start the shop on http://localhost:3100
- `npx playwright test` - run all tests
- `npm run typecheck` - check the types

## Test rules
- Use getByRole and getByLabel before other locators.
- Never use waitForTimeout.
- Every test creates its own data with the fixtures in fixtures/test.ts.
- The test title says the expected result.
- Take expected values from the requirement, not from the code.
- Do not change server.js or the public folder in a test task.

## Requirements
- SAVE10 gives a 10% discount when the total is ₹1000 or more.
- A customer must select a reason to cancel an order.
