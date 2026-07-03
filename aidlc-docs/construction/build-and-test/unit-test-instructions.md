# Unit Test Instructions

## Automated Unit Tests

No unit test framework is configured because the Jira ticket requires a dependency-free static app with no package setup.

## Deterministic Static Checks

Run:

```bash
node --check script.js
```

Expected result:

- Exit code `0`.
- No syntax errors.

## Manual Unit-Level Checks

Validate these JavaScript behavior units through the browser:

- Empty required fields show `Complete all fields before saving feedback.`
- Rating accepts only values exposed by the select control, from 1 to 5.
- Reviewer name and product name inputs enforce `maxlength="80"`.
- Review comment enforces `maxlength="500"`.
- localStorage values are JSON arrays under `feedbackCollector.entries`.
- Rendered user text is displayed as text, not interpreted as HTML.

## Result

`node --check script.js` passed during Build and Test.
