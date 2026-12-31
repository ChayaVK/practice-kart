---
name: api-test
description: Writes API tests for one endpoint of Practice Kart. Use it when a new API test is needed.
argument-hint: [endpoint]
---

Write API tests for: $ARGUMENTS

1. Read tests/api/orders.spec.ts and follow its style.
2. List the cases first: one success, the limits, wrong types, a missing value, no login. Wait for my OK.
3. Use the api fixture. Do not create users by hand.
4. Take expected values from the requirement. If it is missing, ask me.
5. Run only the new file, and show me the result.
