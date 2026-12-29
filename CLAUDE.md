# Notes for AI assistants working on this repo

- Site for את״י (Israeli theatre artists' union). Hebrew, RTL. Live at https://atiunion.org.il via Netlify; every push to `main` deploys (costs credits, so batch changes).
- Content lives in `src/content.js`; app logic in `src/app.js` (vanilla JS, client-side router with clean paths: `/`, `/about/`, `/news/<id>/`, `/members/<slug>/`). Internal links in templates may use `#key`; the app rewrites them to clean paths.
- `build.mjs` renders every route in jsdom and writes `dist/<path>/index.html` + sitemap. Run `npm run build` before pushing; it exits non-zero on script errors.
- Writing style: no em dashes; use commas, colons, semicolons. Gender-inclusive Hebrew forms (יוצרים.ות). Avoid celebratory/marketing tone.
- Join form uses Netlify Forms (`name="join"`, fields: name, email, phone, fields, links, about, consent). Keep the static form markup in the join page so Netlify detects it at deploy.
- Do not commit secrets. Do not add tracking without the board's decision.
