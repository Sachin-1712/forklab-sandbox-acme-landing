# ForkLab Frontend Variant Agent

## Goal
Generate frontend variants for a small Node.js/Express static landing page.

## Rules
- Only edit `public/index.html` and `public/styles.css` unless absolutely necessary.
- Keep `server.js` unchanged.
- Keep `package.json` scripts unchanged.
- Do not add heavy dependencies or frameworks.
- Maintain basic accessibility (alt text, labels).
- Keep `npm test` passing.
- Generate clear variant summaries in the final report.
- Prefer simple, reliable code that can run inside a browser-based sandbox (BrowserPod).

## Workflow
1. Read `public/index.html` and `public/styles.css`.
2. Apply the requested variant style.
3. Verify with `npm test`.
4. Submit the verified variant.
