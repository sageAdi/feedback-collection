# Integration Test Instructions

## Scope

Integration validation covers the static page, browser DOM, form behavior, `localStorage`, and UI state synchronization.

## Setup

Start a local static server from `/Users/adi/Documents/feedback-collection`:

```bash
python3 -m http.server 8000
```

Open:

```text
http://127.0.0.1:8000/index.html
```

## Scenarios

1. Empty state
   - Clear page localStorage.
   - Reload the page.
   - Verify the feedback list is empty and the empty state is visible.

2. Required-field validation
   - Submit the blank form.
   - Verify the status message asks the user to complete all fields.

3. Successful feedback submission
   - Enter reviewer name, product name, rating, and comment.
   - Submit the form.
   - Verify the success message appears.
   - Verify the entry appears in the feedback list.
   - Verify `feedbackCollector.entries` exists in localStorage.

4. Safe rendering
   - Submit a comment containing HTML-like text such as `<strong>not markup</strong>`.
   - Verify it appears as text in the feedback card.

5. Reload persistence
   - Reload the page after saving feedback.
   - Verify the saved entry still appears.

6. Delete individual entry
   - Click the entry's Delete button.
   - Verify the list becomes empty and localStorage contains `[]`.

7. Clear all
   - Save a new entry.
   - Click Clear all.
   - Verify the list becomes empty and localStorage contains `[]`.

## Cleanup

Clear localStorage for `http://127.0.0.1:8000` after validation if desired.

## Result

All scenarios passed during Build and Test using Playwright CLI against the locally served page.
