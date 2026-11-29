# Production launch checklist — RD Global Ventures

## Before deployment
- [ ] Create GitHub repository `rd-global-ventures` under the intended owner.
- [ ] Set CMS repository owner in `public/admin/config.yml`.
- [ ] Configure OAuth proxy; keep client secret out of Git.
- [ ] Complete legal policy copy and verify business contact details.
- [ ] Replace sample article content and remote stock imagery with approved content/assets.
- [ ] Review Dholera Times editorial sourcing and investment disclaimers.

## Staging QA
- [ ] `npm run build` completes without errors.
- [ ] All routes load directly and refresh correctly.
- [ ] `/admin/` authenticates; create draft, upload media and publish test entry.
- [ ] Check images, videos, PDFs, external links and social share previews.
- [ ] Test mobile menu, keyboard navigation, focus states and reduced-motion mode.
- [ ] Test WhatsApp enquiry and confirm its limitations are clearly disclosed.
- [ ] Run Lighthouse on mobile and desktop; check Core Web Vitals.
- [ ] Validate sitemap, robots.txt, canonical tags and JSON-LD.
- [ ] Verify domain in Google Search Console and submit sitemap.

## Cutover and rollback
- [ ] Back up current site files, DNS records and GitHub repository.
- [ ] Confirm HTTPS, canonical host and email MX records.
- [ ] Deploy `dist/` contents to production.
- [ ] Re-test top landing pages, enquiries, CMS and article publishing.
- [ ] Keep old site backup and old repository until the new site has been stable and accepted.

## Revised brand and careers deployment checks
- [ ] Header shows only the supplied RD monogram; clicking it returns to Home.
- [ ] Footer shows the supplied full logo; clicking it returns to Home.
- [ ] WhatsApp buttons show the WhatsApp brand mark, not a generic chat bubble.
- [ ] Header/footer and page transitions are consistent on every route; reduced-motion preference is respected.
- [ ] Dholera Times is linked from within the Dholera SIR page, not the main navigation.
- [ ] Home, About, Industries and Vision hero visuals are AI/business automation focused; Services hero is a digital/creative workspace visual.
- [ ] Retail & FMCG card image loads correctly on desktop and mobile.
- [ ] Career application form validates five open positions and PDF/JPG/JPEG/DOCX resume uploads up to 5 MB.
- [ ] On Hostinger staging (not GitHub Pages), submit test applications and verify the attachment arrives at contact@rdglobalventures.com and CC at neelkothari6335@gmail.com.
- [ ] Verify PHP `mail()` works on the hosting account, or configure an authenticated server-side SMTP sender. Keep credentials out of GitHub.
- [ ] Confirm PHP `upload_max_filesize` is at least 5M and `post_max_size` at least 7M.
