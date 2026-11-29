# GitHub Web Upload Guide — RD Global Ventures

## Create the repository
1. Sign in to GitHub and open https://github.com/new
2. Repository name: `rd-global-ventures`
3. Choose Public (or Private if preferred).
4. Do not initialize with a README, .gitignore, or license.
5. Click Create repository.

## Upload this project using GitHub in your browser
1. Extract the supplied ZIP on Windows.
2. Open the extracted folder. You must see `package.json`, `index.html`, `src`, `public`, `.github`, and `api` directly inside it.
3. In the empty GitHub repository, click Add file → Upload files.
4. Select and drag ALL CONTENTS of the extracted folder into the upload area. Do not upload the enclosing folder and do not upload the ZIP itself.
5. Scroll down. Commit message: `Initial RD Global Ventures website rebuild`.
6. Choose Commit directly to the `main` branch and click Commit changes.

## Enable GitHub Pages preview
1. Open repository Settings → Pages.
2. Under Build and deployment → Source, choose GitHub Actions.
3. Open Actions and wait for `Deploy RD Global Ventures to GitHub Pages` to finish.
4. Open the deployed URL shown in the successful deployment.

The workflow automatically sets the GitHub Pages repository base path from the repository name. Keep the repository named `rd-global-ventures` for the expected preview URL.

## Important production notes
- GitHub Pages is only a static preview host. It cannot execute `api/careers.php`.
- The career application endpoint is intended for Hostinger PHP hosting. Before production, test PHP mail delivery and attachment delivery on a Hostinger staging subdomain. The script currently uses PHP `mail()`; successful delivery depends on Hostinger mail configuration and may require SMTP integration.
- Do not change the live domain DNS or replace the current live website until staging, forms, email delivery, SEO, and mobile checks pass.
- Do not commit passwords, SMTP credentials, API keys, or other secrets to this public repository.
- Review legal page wording, editorial starter posts, image licensing, and all business contact details before launch.
