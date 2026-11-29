# Rozana Expence

Rozana Expence is a vinext app on Cloudflare Workers. It has a guestbook demo that runs only in the browser. The landing page sets canonical, Open Graph, Twitter, and JSON-LD metadata. The app has robots and sitemap routes.

## Run locally

Install pnpm 10.34.9 and Node.js 24. The app also runs on Node.js 22.18+ on the 22.x line, 24.11+ on the 24.x line, or 26+.

```sh
pnpm install --frozen-lockfile
cp .env.example .env.local
pnpm dev
```

Open http://localhost:5173.

`NEXT_PUBLIC_SITE_URL` is a public build-time variable. The app uses it for canonical URLs, social metadata, and the sitemap. Set it to your target origin before you build. Do not put secrets in `NEXT_PUBLIC_*` variables.

`GET /api/health` checks only that the Worker responds.

## Demo and data safety

- Use sample text in the guestbook. The browser keeps messages in memory for the current tab and clears them on reload. It does not send or sync them. This version has no user accounts or file attachments.
- This version does not connect to the old SpacetimeDB database or Cloudflare R2 bucket. It does not migrate, delete, or alter access to existing data, older deployments, or older attachment links.
- Do not connect the demo to a database with personal data. Do not restore upload routes without server-side authorization.
- We plan to add Firebase Auth in a later version. Before you restore shared data or upload routes, enforce per-user read and write checks on the server. Decide how to handle legacy records and links before you deploy those routes.
- Review your Cloudflare build and runtime settings before the next release. This version does not read the old database variables, sign-in variables, or upload binding.

## Checks

- `pnpm check` runs formatting, linting, and typechecks.
- `pnpm test` runs the app tests.
- `pnpm run ci` generates Worker types, runs `pnpm check` and `pnpm test`, and builds the app. It does not deploy.
- `pnpm fallow` checks for unused code, duplication, and complexity. GitHub Actions fails pull requests that add new Fallow findings.
- `pnpm react:doctor` scans React code for issues. GitHub Actions reports its findings as advisory.

## License

This repository uses the [Apache License 2.0](LICENSE).
