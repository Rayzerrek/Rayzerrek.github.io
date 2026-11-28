# Kacper Ficek — portfolio

```sh
pnpm install
pnpm dev
pnpm check
pnpm lint
pnpm format
pnpm build
```

SvelteKit generates static HTML in `build/`. Routes live in `src/routes/` and render without client-side hydration. The only browser script is `static/copy-email.js`; content and navigation work without it.

GitHub Pages deploys `build/` from the `main` branch through GitHub Actions. In the repository’s Pages settings, choose **GitHub Actions** as the source. The build includes `404.html` for missing URLs.
