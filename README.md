# voxtrad
Two Raccoons

## Running locally

The site is plain static HTML/CSS/JS. The PT/EN translations are loaded with `fetch`, so open it through a local server rather than as a file.

```bash
npm install
npm run dev
```

This serves the site at http://localhost:3000 and reloads the browser when HTML, CSS, JS, translation or asset files change.

`package.json` is only for local development. Deploying still means publishing the static files as they are; no build step is needed.
