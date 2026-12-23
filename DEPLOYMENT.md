# Cloudflare Pages deployment

This project deploys through Cloudflare Pages Git integration. Cloudflare builds the
`main` branch and publishes the `dist` directory; no GitHub Actions deployment or
Wrangler command is required.

## Cloudflare dashboard

1. Open **Workers & Pages** and select **Create application** -> **Pages** ->
   **Import an existing Git repository**.
2. Choose this repository and use `dinner-spinner` as the Pages project name.
3. Set the production branch to `main` and use these build settings:

| Setting | Value |
| --- | --- |
| Framework preset | `None` (configure manually) |
| Build command | `yarn build` |
| Build output directory | `dist` |
| Root directory | `/` |

4. Under **Custom domains**, add `dinner-spinner.sohab.dev` and complete the DNS
   verification shown by Cloudflare.
5. Under **Settings** -> **Environment variables**, add these production variables:

| Variable | Value |
| --- | --- |
| `NODE_VERSION` | `24` |
| `YARN_VERSION` | `1.22.22` |
| `VITE_SITE_URL` | `https://dinner-spinner.sohab.dev` |

   `YARN_VERSION` is required because the project uses a Yarn 1 lockfile while
   Cloudflare Pages currently defaults to Yarn 4.
6. Deploy and submit `https://dinner-spinner.sohab.dev/sitemap.xml` in Search
   Console. Cloudflare also creates preview deployments for pull requests.

`VITE_SITE_URL` sets canonical URLs, Open Graph image URLs, the generated sitemap,
structured data, and the LLM indexes.

## Migration from GitHub Pages

The repository no longer contains a GitHub Pages workflow or the `gh-pages`
dependency. After the first Cloudflare deployment succeeds, disable GitHub Pages in
the repository's **Settings** -> **Pages** to avoid serving the retired site.

The build writes a top-level `404.html`, so Cloudflare Pages answers unknown addresses
with a real 404 instead of the home page. That turns off its SPA fallback, so every
route in `src/App.tsx` needs a prerendered file from `scripts/prerender.ts`;
`yarn audit-seo` fails when one is missing.
