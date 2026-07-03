# Security Test Instructions

## Scope

Security validation is limited to this static local-only app.

## Checks

1. Secrets and external dependencies
   - Verify `index.html`, `styles.css`, and `script.js` contain no API keys, secrets, external scripts, CDN references, or remote URLs.

2. Safe rendering
   - Submit feedback containing HTML-like text.
   - Verify the text is rendered literally and not interpreted as markup.

3. Sensitive data avoidance
   - Verify the form captures only reviewer name, product name, rating, and comment.
   - Verify the page warns users not to enter passwords, payment details, health information, or other sensitive data.

4. Storage behavior
   - Verify data is stored only in browser localStorage under `feedbackCollector.entries`.

## Result

Passed during Build and Test:

- Static dependency/URL scan found no external references.
- HTML-like comment text rendered literally.
- Browser console had zero errors and zero warnings after the favicon fix.
