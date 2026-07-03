# Build Instructions

## Prerequisites

- A modern browser.
- No package manager or dependency installation is required.
- Optional local static server for browser validation:
  - `python3 -m http.server 8000`

## Environment Setup

No environment variables, secrets, backend services, databases, or external accounts are required.

## Build Command

No build command is required. This project is a dependency-free static app.

## Run Locally

From `/Users/adi/Documents/feedback-collection`:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://127.0.0.1:8000/index.html
```

## Expected Output

The page should load with:

- Product Feedback Collector heading.
- Product review form.
- Stored feedback section.
- Empty state when no feedback exists.

## Build Artifacts

Application files:

- `index.html`
- `styles.css`
- `script.js`

## Troubleshooting

- If port 8000 is unavailable, use another port such as `python3 -m http.server 8080`.
- If feedback does not persist, confirm the browser allows `localStorage` for the page origin.
- If the UI shows malformed stored data behavior, clear localStorage for the page and reload.
