# RD Global Ventures — Website

A React 19 + Vite 7 corporate website for RD Global Ventures. The positioning is advisory-led: AI and business automation, digital transformation, business consultancy, digital marketing, technology and Dholera real-estate advisory.

## Pages and content

Home, About, Services, Industries, Our Vision, Careers, Dholera SIR (with Dholera Times as a subsection), Blog, FAQs, Contact and legal information. Blog and Dholera Times articles are Markdown content in `src/content/` and can be managed through the Decap CMS at `/admin/` after its GitHub repository and OAuth settings are configured.

## Brand and UX

- Header: supplied RD monogram only; clicking it returns to Home.
- Footer: supplied full RD Global Ventures logo; clicking it returns to Home.
- WhatsApp controls use the WhatsApp mark, not a generic chat bubble.
- Shared header/footer, page transitions, scroll reveals, hover/tap feedback and reduced-motion support are included.
- Dholera Times is linked inside the Dholera SIR page and is not a top-level header item.
- Home, About, Industries and Vision hero imagery is AI/business-automation focused; Services uses a creative/digital workspace visual; Retail & FMCG has a retail image.

## Local development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

The build runs sitemap generation, Vite, then route pre-rendering. The SSR renderer imports `StaticRouter` from `react-router` (React Router 7).

## GitHub Pages preview

The workflow `.github/workflows/deploy.yml` builds and deploys a temporary GitHub Pages preview. It sets Vite's base path from the repository name and uses `BrowserRouter` with `import.meta.env.BASE_URL`. GitHub Pages Settings → Pages → Build and deployment → Source must be set to **GitHub Actions**.

## Hostinger production deployment

Build without `VITE_BASE_PATH` (the default `/`) and upload the **contents of `dist/`** to the Hostinger domain's document root. Keep existing DNS/email MX records unless a planned cutover specifically requires changing them. Test on a staging subdomain before replacing the live website.

## Career application form and email delivery

The Careers page offers these openings:
- AEO/GEO/SEO Intern
- Digital Marketing Intern
- Tele-Sales Intern
- Graphic Designer Intern
- Video Editor Intern

The form accepts PDF, JPG, JPEG or DOCX resumes up to 5 MB. `api/careers.php` validates the applicant fields and attachment, emails `contact@rdglobalventures.com`, and CCs `neelkothari6335@gmail.com`. Vite copies this PHP endpoint to `dist/api/careers.php`.

**Important:** PHP cannot run on GitHub Pages. The career form's email submission must be tested on Hostinger staging, where PHP is supported. The endpoint currently uses PHP `mail()`. Confirm that Hostinger permits it and that SPF/DKIM/DMARC and sender authentication are configured. If `mail()` is unavailable or mail is not delivered, configure authenticated SMTP server-side; never commit SMTP credentials or API keys to this public repository. Ensure PHP upload limits allow 5 MB (`upload_max_filesize` at least 5M and `post_max_size` at least 7M). Do not consider applications live until a real test confirms the email and attachment reach both mailboxes.

## Pre-launch checks

- Replace illustrative remote stock images with licensed, compressed WebP/AVIF brand assets where required.
- Verify social profile identity and links.
- Configure Decap CMS `repo` and OAuth backend for the actual GitHub owner/repository.
- Review legal policy starter text with qualified counsel.
- Test every route, image, navigation link, CMS publishing flow, form and mobile breakpoint.
- Run Lighthouse/Core Web Vitals and accessibility checks.
- Confirm Dholera facts, claims, sources and any property-related details before publishing.
