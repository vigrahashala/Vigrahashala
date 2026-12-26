# VigrahaShala — Technical SEO, Performance & React Migration Audit

Prepared for KV & team (24 Dec 2026).  
Original handover folder (`vigrahashala-website\`) was **not modified**.  
New React (JavaScript) rebuild lives in `vigrahashala-react\`.

## 1. Original Astro 5 Site — Findings (Worst First)

| Priority | Area | Finding | Impact |
|---|---|---|---|
| **High** | Security / Config | `public/_headers` uses `microphone=(self)` while `vercel.json` uses `microphone=()` | Voice feedback on `/status` could break depending on host |
| **High** | Business Data | Phone mismatch: `src/data/site.ts` lists `+91 83411 58070` · `+91 63042 76311`, while `_reference/brand/BRIEF.md` lists `+91 63042 76311` · `+91 99897 01166` | Leads/WhatsApp could route to the wrong number — **confirm with KV before launch** |
| **High** | Performance (Media) | Oversized originals in `public/`: `ekalavya-junction.mp4` (`6.09 MB`), `rajiv-circle.mp4` (`4.71 MB`), `shivaji-junction.mp4` (`3.04 MB`), `hero-3d-printing.mp4` (`2.90 MB`), `about-craft-process.mp4` (`2.86 MB`), `scan-hanuman.mp4` (`2.70 MB`), `finished-work-showreel.mp4` (`2.29 MB`), `royal-figure-finished.jpg` (`1.92 MB`) | Slow mobile downloads on 4G/5G; `royal-figure-finished.jpg` should be compressed to WebP/AVIF (~150–250 KB) |
| **Medium** | Technical SEO | `src/pages/404.astro` did not set `noindex` | Risk of soft-404 indexing |
| **Medium** | Technical SEO | `public/robots.txt` was missing `Sitemap:` URL and did not disallow `/account` | Slower discovery and unnecessary crawling of login page |
| **Medium** | Structured Data | `Base.astro` only emitted `LocalBusiness` schema | Missing `Service`, `BreadcrumbList`, `FAQPage`, and `Product` rich-result schemas |
| **Medium** | Performance (CWV) | Missing `<link rel="preload" as="image">` on LCP hero image and missing `width`/`height` on `why`/gallery/step images | Slightly higher LCP & CLS risk |
| **Medium** | On-Page / Image SEO | Several meaningful `<img>` tags in `ServicePage.astro` used empty `alt=""` | Missed image-search ranking & accessibility context |
| **Low** | Caching & PWA | `public/_headers` lacked long-term `Cache-Control` rules; no `manifest.webmanifest` | Repeat visits re-validate static assets unnecessarily |

## 2. What Changed in the React (JavaScript) Rebuild (`vigrahashala-react\`)

- **Stack:** Vite 6 + React 19 + React Router 7 (**pure JavaScript `.jsx`/`.js`**, zero TypeScript).
- **SEO-safe static prerendering:** Custom zero-dependency SSR prerender script (`scripts/prerender.mjs`) builds real static HTML for every route (`dist/index.html`, `dist/custom.html`, `dist/film-props.html`, `dist/3d-printing.html`, `dist/3d-scanning.html`, `dist/moulds.html`, `dist/about.html`, `dist/contact.html`, `dist/privacy.html`, `dist/terms.html`, `dist/404.html`, plus private shells) matching Astro's no-trailing-slash URLs for Cloudflare Pages.
- **Exact media preserved:** All `153` files from `vigrahashala-website/public/` (`93` images, `32` MP4 videos, `20` poster JPGs, `6` brand/icon files, plus upgraded `robots.txt` and `_headers`). The `41` parked renders in `extra_pictures_parked_branch\` were **not** auto-included.
- **Exact live palette preserved:** `src/styles/tokens.css` copies the live neutral/charcoal/bronze palette verbatim (`#F3F4F6`, `#FFFFFF`, `#1E2024`, `#8A4F1D`, `#E0A468`). The alternate letterhead palette (`#BF8A3A` gold, `#B30226` crimson, `#FBF7F0` cream) is documented as a comment only.
- **Bundle & CWV optimization:**
  - `@supabase/supabase-js` is **lazily dynamically imported** only on `/account`, `/admin`, `/admin/projects`, `/status`, or contact submission when env vars are set.
  - Hero images carry `fetchPriority="high"`, `decoding="sync"`, explicit `width`/`height`, and `<link rel="preload" as="image">`.
  - Hero and showcase videos load only after `window.load` / viewport entry via `IntersectionObserver`, and stay disabled under `prefers-reduced-motion` or `saveData`.
  - Interactive `OrderFlow` switcher and accessible keyboard **Lightbox** added for galleries.
- **On-Page & Technical SEO upgrades:**
  - Unique `<title>`, `<meta description>`, canonical URL, `og:locale="en_IN"`, complete Open Graph & Twitter tags on every route.
  - Full JSON-LD: `LocalBusiness` sitewide, `BreadcrumbList` on inner pages, `Service` + `FAQPage` on all 5 service pages, and `Product` when `showProducts` is turned on.
  - Dynamic `dist/sitemap.xml` (respects `showProducts = false` and excludes private/404 routes).
  - Upgraded `public/robots.txt` (`Disallow: /account`, `/admin`, `/status` + `Sitemap:` directive).
  - Upgraded `public/_headers` with CSP, HSTS, `Referrer-Policy`, `microphone=(self)`, and immutable asset caching.
  - `public/manifest.webmanifest` added.

## 3. Open Decisions Needed From KV Before Launch

1. **Confirm phone numbers & WhatsApp:** `+91 83411 58070` vs `+91 99897 01166`.
2. **Colour palette confirmation:** Keep live site palette (`#F3F4F6` / `#1E2024` / `#8A4F1D`) or move toward letterhead palette (`#FBF7F0` / `#BF8A3A` / `#B30226`).
3. **Shop / marketplace scope:** Own products only vs. multi-seller, Razorpay payments, and when to flip `showProducts = true` in `src/data/site.js`.
4. **Media compression sign-off:** Approve compressing `royal-figure-finished.jpg` (1.92 MB) and hero MP4s (`3–6 MB` each) to modern WebP/AVIF and lower-bitrate H.264/WebM.
5. **Parked renders:** Confirm which of the `41` renders in `extra_pictures_parked_branch\` should go live.
6. **Supabase dev project:** Use a separate dev project under `anil@vigrahashala.com` for testing auth, enquiries, `/admin`, and `/status` — never write test data to live.
