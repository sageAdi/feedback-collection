# E2E Test Instructions

## Tooling

E2E validation was performed with the Playwright CLI wrapper:

```bash
/Users/adi/.codex/skills/playwright/scripts/playwright_cli.sh
```

## Tested Flow

1. Open `http://127.0.0.1:8000/index.html`.
2. Confirm empty state is visible.
3. Submit blank form and confirm required-field error appears.
4. Fill reviewer name, product name, rating, and review comment.
5. Submit feedback and confirm success message appears.
6. Confirm feedback appears in the list.
7. Confirm feedback is stored in localStorage.
8. Reload and confirm feedback persists.
9. Delete the entry and confirm localStorage becomes `[]`.
10. Add another entry and use Clear all.
11. Confirm empty state returns and localStorage remains `[]`.
12. Confirm browser console has zero errors and zero warnings.

## Result

The E2E flow passed during Build and Test.
