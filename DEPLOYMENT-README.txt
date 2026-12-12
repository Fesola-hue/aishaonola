Aisha Onola — Website export (10 December 2026)

This archive contains the Vite/React application source, static assets and the built dist/ directory.
Open the extracted folder in your IDE.

Local development:
  npm ci
  npm run dev

Production build:
  npm run build

Cloudflare Pages: use npm run build as your build command and dist as your output directory.
For direct upload in Cloudflare Pages, upload the contents of dist.
For an existing Workers deployment, inspect wrangler.jsonc and confirm its name and routing are correct for your account before running npm run deploy.
The actual live domain is not changed by this export.

The preview source commit is ebbd5377cbb10035a1cf17dfe6714c1fa19185f4.
Node.js and npm must be installed. Dependencies are not bundled.
