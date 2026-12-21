# Morning Readout

[![Checks](https://github.com/Bryant-Cook/Morning-Readout/actions/workflows/checks.yml/badge.svg)](https://github.com/Bryant-Cook/Morning-Readout/actions/workflows/checks.yml)

![The Morning Readout home page with cards for the three tools](docs/screenshot.png)

The homepage at [morningreadout.com](https://morningreadout.com/). It links to the three tools:

- [Localization Checker](https://locale.morningreadout.com/)
- [Performance Monitor](https://speed.morningreadout.com/)
- [Job Finder](https://jobs.morningreadout.com/)

The page is static HTML with one linked stylesheet. A small Cloudflare Worker serves the files and sends `www.morningreadout.com` to `morningreadout.com`.

## Files

- `src/index.html` and `src/404.html`: the pages. The build fills in the stylesheet name and the tile wall.
- `src/styles/`: the SCSS. Dark mode is the `.dark-theme` class on `<body>`.
- `src/static/`: files copied as they are (font, favicon, `theme.js`, `robots.txt`, `sitemap.xml`).
- `scripts/build.mjs`: compiles the SCSS and writes `dist/`.
- `worker/index.js`: the Worker.

## Commands

```sh
npm install
npm run build    # writes dist/
npm run dev      # builds, then serves it locally with Wrangler
npm run deploy   # builds, then deploys to Cloudflare
```

Deploying needs Cloudflare credentials in the environment (`CLOUDFLARE_API_KEY`, `CLOUDFLARE_EMAIL`, and `CLOUDFLARE_ACCOUNT_ID`). They are never stored in this repository.
