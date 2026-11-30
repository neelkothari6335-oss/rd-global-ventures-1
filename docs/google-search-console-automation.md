# Google Search Console sitemap automation

The deployment workflow submits `https://www.rdglobalventures.com/sitemap.xml` to the verified URL-prefix property after a successful GitHub Pages deployment.

## One-time Google setup

1. Open Google Cloud Console and create or select a project.
2. Enable **Google Search Console API** for that project.
3. Create a service account and create a JSON key for it. Keep the JSON key private.
4. Copy the service account email address.
5. In Google Search Console, open the `https://www.rdglobalventures.com/` property, go to **Settings → Users and permissions**, and add that service account email with **Owner** permission.
6. In this GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**.
7. Name the secret exactly `GSC_SERVICE_ACCOUNT_JSON` and paste the complete contents of the service-account JSON key file as its value. Do not commit the key or paste it into source files.
8. Push a new commit to `main`, or manually run **Deploy RD Global Ventures to GitHub Pages** from the Actions tab.

## What happens on each deployment

- The existing build regenerates `public/sitemap.xml` from the blog Markdown, Dholera Times Markdown, Dholera Times article JSON, and the site's static routes.
- GitHub Pages deploys the build.
- Only after deployment succeeds, a separate job authenticates with the service account and submits the sitemap to the verified Search Console property through the Search Console Sitemaps API.
- If the secret is not configured, the deployment still succeeds and the sitemap-submission job reports that it was skipped.

## Important Google limitation

The Search Console API supports sitemap submission and URL Inspection, but it does **not** expose the Search Console UI's per-URL **Request indexing** button. Google's separate Indexing API is restricted to eligible job-posting pages and livestream pages with the required structured data; it must not be used for ordinary blog posts or general pages.

Sitemap submission helps Google discover URLs. It does not force crawling or guarantee indexing or a particular indexing time. Google decides which pages to crawl and index.

## Security and cost

- Store the service-account JSON only as the GitHub Actions secret `GSC_SERVICE_ACCOUNT_JSON`.
- Do not expose the private key in logs, commits, issues, or chat.
- The Search Console API and sitemap submission have no separate Google usage fee for this workflow. GitHub Actions usage remains subject to the repository/account's included minutes and applicable GitHub limits.
