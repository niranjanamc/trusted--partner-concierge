# VoyageMonk (`voyagemonk.com`) Prioritized SEO Task Backlog

> **Document Version**: 1.2.0 | **Date**: 2026-12-09
> **Active Branch**: `feature/seo-masterplan` (branched from `main` @ `1c19051`; cross-verified against live `origin/gh-pages` @ `1096f05`)
> **Status**: **Implementation Complete (Code & Verification)** — Ready for review, merge to `main`, and clean deploy to `gh-pages`.
> **Companion Plan**: [voyagemonk-seo-masterplan.md](./voyagemonk-seo-masterplan.md)

---

## 1. Summary Backlog Table

| Task ID | Priority | Pillar | Title | Target File(s) / Route(s) | Status |
|---|---|---|---|---|---|
| `SEO-TECH-01` | `P0` | 1 | Fix `prerender_routes.cjs` bugs & implement full-DOM static pre-rendering (Option A) | `scripts/prerender_routes.cjs`, `package.json`, `dist/` | **Done** |
| `SEO-TECH-02` | `P0` | 1 | Fix broken `/contact` link & add catch-all `*` 404 route (`noindex`) | `src/App.jsx`, `src/pages/NotFound.jsx`, `src/pages/CorporateEvents.jsx` | **Done** |
| `SEO-TECH-03` | `P0` | 1 | Add static canonical tag to `index.html` & align `sitemap.xml` / `robots.txt` | `index.html`, `public/sitemap.xml`, `public/robots.txt` | **Done** |
| `SEO-SEC-02` | `P0` | 1 | Rotate & purge `.env` + `.gitignore` committed on live `origin/gh-pages` branch | `origin/gh-pages` (`.env`, `.gitignore`), `package.json` (`deploy` script) | **Code Done / Deploy & Key Rotation Pending** |
| `SEO-ONPAGE-01` | `P1` | 4 | Create `1200x630` branded OG/Twitter image & fix fallback meta tags | `public/og-voyagemonk.jpg`, `index.html`, `src/components/common/SEO.jsx` | **Done** |
| `SEO-ONPAGE-02` | `P1` | 4 | Standardize `<title>` (50–60 chars), `<meta description>` (140–160 chars) & single `<h1>` across all routes | `src/pages/*.jsx`, `src/components/common/SEO.jsx`, `scripts/prerender_routes.cjs` | **Done** |
| `SEO-ONPAGE-03` | `P1` | 4 | Fix HTML5 landmarks (remove nested `<main>`, add `<header>`) & heading hierarchy in Footer | `src/components/layout/Layout.jsx`, `Footer.jsx`, `src/pages/Terms.jsx`, `PrivacyPolicy.jsx` | **Done** |
| `SEO-SCHEMA-01` | `P1` | 5 | Upgrade JSON-LD: `WebSite`, `TravelAgency` consistency, `BreadcrumbList`, and `FAQPage` schemas | `src/data/seoSchemas.js`, `src/components/common/SEO.jsx`, `src/pages/*.jsx` | **Done** |
| `SEO-CWV-01` | `P1` | 2 | Remove 141 MB of unused `public/images/` bloat (`backup/`, `destinations/`) & prune dead packages | `public/images/`, `package.json` | **Deferred (Per User)** |
| `SEO-CWV-02` | `P1` | 2 | Compress hero/icon PNGs to WebP (<120 KB heroes), replace Unsplash hotlinks & CSS hero backgrounds | `src/assets/images/webp/`, `src/pages/*.jsx`, `src/pages/*.module.css` | **Done** |
| `SEO-CWV-03` | `P2` | 2 | Add explicit `width`/`height`, `loading="lazy"`, `fetchPriority="high"` & verify 375px mobile CWV | `src/pages/*.jsx`, `src/components/layout/Navbar.jsx` | **Done** |
| `SEO-CONTENT-01` | `P1` | 3, 6 | Build `/contact` page with EmailJS B2B/B2C inquiry form, SLA & NAP block | `src/pages/Contact.jsx`, `Contact.module.css`, `src/App.jsx`, `Footer.jsx`, `Navbar.jsx` | **Done** |
| `SEO-CONTENT-02` | `P2` | 3, 6 | Build B2B `/corporate-travel` & B2C `/luxury-concierge` pillar pages & update Home routing | `src/pages/CorporateTravel.jsx`, `LuxuryConcierge.jsx`, `Home.jsx`, `App.jsx` | **Done** |
| `SEO-CONTENT-03` | `P2` | 6 | Add visible buyer-objection FAQ accordions, cross-links & E-E-A-T section on service/About pages | `src/pages/FlightBooking.jsx`, `Hotels.jsx`, `CarRental.jsx`, `CorporateEvents.jsx`, `Visa.jsx`, `About.jsx` | **Done** |
| `SEO-SEC-01` | `P1` | 1, 6 | Sanitize Monk chat HTML rendering & fix `.env.example` / ChatContext trigger | `src/components/chat/ChatWidget.jsx`, `.env.example`, `src/context/ChatContext.jsx` | **Done** |
| `SEO-GEO-01` | `P2` | 7 | Add `public/llms.txt`, GEO comparison/summary blocks & standardize Footer NAP/social links | `public/llms.txt`, `src/components/layout/Footer.jsx`, `src/pages/CorporateTravel.jsx` | **Done** |
| `SEO-OPS-01` | `P3` | 9 | Add env-gated GA4 (`VITE_GA4_MEASUREMENT_ID`) & conversion event tracking | `src/utils/analytics.js`, `src/App.jsx`, `ChatWidget.jsx`, `Footer.jsx` | **Done (Env-Gated)** |
| `SEO-OPS-02` | `P3` | 7, 8, 9 | Execute external SOPs: GitHub Pages HTTPS, GSC, Bing Webmaster, GBP & B2B directory citations | External Dashboards (GoDaddy, GitHub, GSC, Bing, GBP) | **Manual SOP Pending** |

**Counts by Priority**: `P0`: 4 | `P1`: 8 | `P2`: 4 | `P3`: 2 (**Total: 18 tasks**)

---

## 2. Detailed Task Cards

### `SEO-TECH-01` — Fix `prerender_routes.cjs` & Implement Full-DOM Static Pre-rendering (`P0` | Pillar 1)
* **Target File(s)**: `scripts/prerender_routes.cjs`, `package.json`, `index.html`
* **Exact Implementation Spec**:
  1. Replace the brittle single-line regex `<meta name="description" content=".*?" \/>/` with multiline-safe replacement (`/s` flag or `[\s\S]*?`) and fix duplicate `| VoyageMonk` title formatting.
  2. Upgrade `scripts/prerender_routes.cjs` (using headless Chromium via `playwright` or `puppeteer` serving `dist/` on a local ephemeral port) to capture the fully hydrated React DOM (`<div id="root">...</div>`) and `react-helmet-async` `<head>` tags (including `<title>`, `<meta>`, `<link rel="canonical">`, and `<script type="application/ld+json">`) for `/` and all public routes into `dist/index.html` and `dist/<route>/index.html`.
  3. Keep `npm run build` executing `vite build && node scripts/prerender_routes.cjs`.
* **Acceptance Criteria**:
  - `dist/index.html` and every `dist/<route>/index.html` contain non-empty rendered `<h1>` and body text inside `<div id="root">`, unique `<title>`, unique `<meta name="description">`, exact `<link rel="canonical" href="https://voyagemonk.com/...">`, and valid JSON-LD `<script>` tags.
  - Zero duplicate `| VoyageMonk | VoyageMonk` strings in any `<title>`.
* **Verification Method**: Run `npm run build` and inspect `dist/index.html`, `dist/about/index.html`, and `dist/car-rental/index.html` via CLI (`grep` / Node HTML parser check).

---

### `SEO-TECH-02` — Fix Broken `/contact` Link & Add 404 Catch-All Route (`P0` | Pillar 1)
* **Target File(s)**: `src/App.jsx`, `src/pages/NotFound.jsx` (new), `src/pages/CorporateEvents.jsx`
* **Exact Implementation Spec**:
  1. Create `src/pages/NotFound.jsx` rendering a semantic 404 page with `<Helmet><meta name="robots" content="noindex, nofollow" /><title>Page Not Found | VoyageMonk</title></Helmet>`, clear message, and links to `/`, `/corporate-events`, and `/contact`.
  2. Register `<Route path="*" element={<NotFound />} />` at the bottom of `<Routes>` in `src/App.jsx`.
  3. Ensure `/contact` resolves cleanly (paired with `SEO-CONTENT-01`; if `/contact` is deferred, temporarily point `CorporateEvents.jsx` line 145 to Monk chat or `mailto:` until `/contact` ships).
* **Acceptance Criteria**:
  - Navigating to `/non-existent-page` renders `NotFound` with `noindex, nofollow` meta tag instead of a blank `<main>`.
  - Zero broken `<Link to="...">` targets across `src/`.
* **Verification Method**: Run `grep -rn 'to="/' src/` and verify every target matches a route in `src/App.jsx`; test an unknown route in headless browser / `vite preview`.

---

### `SEO-TECH-03` — Align `index.html`, `sitemap.xml` & `robots.txt` (`P0` | Pillar 1)
* **Target File(s)**: `index.html`, `public/sitemap.xml`, `public/robots.txt`
* **Exact Implementation Spec**:
  1. Add `<link rel="canonical" href="https://voyagemonk.com/" />` and `<meta name="robots" content="index, follow" />` to `index.html`.
  2. Update `public/sitemap.xml` to include all live public canonical URLs (`/`, `/corporate-travel`, `/luxury-concierge`, `/car-rental`, `/corporate-events`, `/flight-booking`, `/hotels`, `/visa`, `/about`, `/promise`, `/contact`, `/privacy`, `/terms`) with current `lastmod` dates (`2026-12-09`) and `https://voyagemonk.com` non-trailing-slash URLs (except `/`).
  3. Exclude unrouted legacy pages (`/destinations`, `/services`) from `sitemap.xml` without adding dead `Disallow` rules to `public/robots.txt` (avoiding accidental blocks if those routes are introduced later).
* **Acceptance Criteria**:
  - `public/sitemap.xml` is valid XML containing only HTTP 200 canonical HTTPS URLs.
  - `public/robots.txt` references `Sitemap: https://voyagemonk.com/sitemap.xml` and blocks retired routes only.
* **Verification Method**: Validate `public/sitemap.xml` with `xmllint --noout public/sitemap.xml` (or Node XML parser) and verify every `<loc>` matches `src/App.jsx` routes.

---

### `SEO-SEC-02` — Rotate & Purge `.env` Committed on Live `origin/gh-pages` (`P0` | Pillar 1 / Security)
* **Target File(s)**: `origin/gh-pages` (`.env`, `.gitignore`), `package.json` (`deploy` script)
* **Exact Implementation Spec**:
  1. Audit and **rotate** any API keys/service IDs present in `.env` committed on `origin/gh-pages` (`1096f05`).
  2. Update `deploy` script in `package.json` to ensure `gh-pages` deploys cleanly without dotfiles (`gh-pages -d dist -f` / `--no-history` or clean orphan force-push after approval) so `.env` and `.gitignore` are completely removed from `origin/gh-pages` and its branch history.
  3. Confirm `VITE_GEMINI_API_KEY_B64` in Google Cloud Console has strict HTTP referrer restrictions (`https://voyagemonk.com/*`) or is moved behind a serverless proxy.
* **Acceptance Criteria**:
  - `git ls-tree -a origin/gh-pages` shows zero `.env` or `.gitignore` files and `dist/` contains zero dotfiles.
  - `https://voyagemonk.com/.env` returns 404.
* **Verification Method**: Run `git ls-tree -la origin/gh-pages` after deploy and verify `curl -I https://voyagemonk.com/.env` returns 404.

---

### `SEO-ONPAGE-01` — Create `1200x630` Branded OG Image & Fix Social Cards (`P1` | Pillar 4)
* **Target File(s)**: `public/og-voyagemonk.jpg` (new), `index.html`, `src/components/common/SEO.jsx`, `scripts/prerender_routes.cjs`
* **Exact Implementation Spec**:
  1. Generate/add a crisp `1200x630` branded Open Graph / Twitter Card image at `public/og-voyagemonk.jpg` (<150 KB) featuring VoyageMonk navy/gold branding and tagline.
  2. Update `DEFAULT_IMAGE` in `src/components/common/SEO.jsx`, `og:image` / `twitter:image` in `index.html` (and set `twitter:card` to `summary_large_image`), and `scripts/prerender_routes.cjs` to reference `https://voyagemonk.com/og-voyagemonk.jpg`.
  3. Add explicit `og:image:width` (`1200`) and `og:image:height` (`630`) meta tags.
* **Acceptance Criteria**:
  - `file public/og-voyagemonk.jpg` reports `1200 x 630`.
  - Every generated `dist/**/index.html` references `https://voyagemonk.com/og-voyagemonk.jpg`.
* **Verification Method**: Inspect image dimensions via `file` and inspect `dist/**/index.html` meta tags.

---

### `SEO-ONPAGE-02` — Standardize Titles (50–60 Chars), Meta Descriptions (140–160 Chars) & Single `<h1>` (`P1` | Pillar 4)
* **Target File(s)**: `src/components/common/SEO.jsx`, `src/pages/*.jsx`, `scripts/prerender_routes.cjs`
* **Exact Implementation Spec**:
  1. Update `SEO.jsx` so titles that already include `VoyageMonk` don't get double-suffixed, and apply exact approved titles (50–60 chars) and meta descriptions (140–160 chars) from Section 3 of the Master Plan across all pages and `prerender_routes.cjs`.
  2. Ensure every page has exactly one `<h1>` and sequential `<h2>` -> `<h3>` headings (no skipped levels).
  3. Update `Home.jsx` H1 to reflect dual-funnel national/global capability anchored in Bengaluru rather than "Karnataka only".
* **Acceptance Criteria**:
  - All route `<title>` lengths are 50–60 chars; all `<meta name="description">` lengths are 140–160 chars.
  - Exactly 1 `<h1>` per rendered page.
* **Verification Method**: Automated Node verification script checking character counts and heading levels across `dist/**/index.html`.

---

### `SEO-ONPAGE-03` — Fix HTML5 Landmarks & Footer Heading Hierarchy (`P1` | Pillar 4)
* **Target File(s)**: `src/components/layout/Layout.jsx`, `src/components/layout/Footer.jsx`, `src/pages/Terms.jsx`, `src/pages/PrivacyPolicy.jsx`
* **Exact Implementation Spec**:
  1. Wrap `<TopBanner />` and `<Navbar />` inside `<header>` in `Layout.jsx`.
  2. Replace nested `<main className={styles.content}>` in `Terms.jsx` (line 475) and `PrivacyPolicy.jsx` (line 371) with `<div className={styles.content}>` so every page has exactly one `<main>` landmark.
  3. Change `<h3>` (`voyagemonk.com`) and `<h4>` (`Explore`, `Contact`) in `Footer.jsx` to styled `<p>` / `<div>` elements so footer labels don't distort document heading outlines.
* **Acceptance Criteria**:
  - Every route has 1 `<header>`, 1 `<nav>`, 1 `<main>`, and 1 `<footer>` with zero nested `<main>` tags.
  - Visual styling of Footer and Legal pages remains identical.
* **Verification Method**: Inspect DOM landmarks in headless browser and run `npm run lint`.

---

### `SEO-SCHEMA-01` — Upgrade JSON-LD Structured Data (`P1` | Pillar 5)
* **Target File(s)**: `src/data/seoSchemas.js`, `src/components/common/SEO.jsx`, `src/pages/*.jsx`
* **Exact Implementation Spec**:
  1. Update `organizationSchema` in `src/data/seoSchemas.js`: point `logo`/`image` to `https://voyagemonk.com/og-voyagemonk.jpg` (or separate `logo` `favicon.png` and `image` `og-voyagemonk.jpg`), align `openingHoursSpecification` + `contactPoint` with visible business hours (`Mo-Sa 09:00-18:00` desk + 24/7 trip support), and add verified `sameAs` links only when supplied.
  2. Add `websiteSchema` (`@type: 'WebSite'`) on `/`.
  3. Add a `buildBreadcrumbSchema(items)` helper in `seoSchemas.js` and pass `BreadcrumbList` on all sub-pages.
  4. Add `buildFaqSchema(faqs)` helper and attach `FAQPage` schema strictly matching visible FAQ items added in `SEO-CONTENT-02`/`03`.
* **Acceptance Criteria**:
  - Every `dist/**/index.html` contains valid, parseable `<script type="application/ld+json">` matching visible page content.
  - Zero fabricated `AggregateRating` or `Review` objects.
* **Verification Method**: Parse all JSON-LD blocks via Node `JSON.parse()` and verify against Schema.org Validator.

---

### `SEO-CWV-01` — Remove 141 MB of Unused `public/images/` Bloat & Prune Dead Deps (`P1` | Pillar 2)
* **Target File(s)**: `public/images/backup/`, `public/images/destinations/`, `package.json`, `src/pages/Destinations.jsx`, `src/pages/Services.jsx`
* **Exact Implementation Spec**:
  1. *(Pending user confirmation)* Remove `public/images/backup/` (101 MB) and unused `public/images/destinations/` (40 MB) from `public/` so Vite stops copying 141 MB of dead assets into `dist/`.
  2. Remove unused packages (`leaflet`, `react-leaflet`, `@hello-pangea/dnd`, `dotenv`) from `package.json` if `Destinations` remains retired, and clean up unreferenced `src/assets/images/` files (`services_hero.png`, etc.).
* **Acceptance Criteria**:
  - `dist/` total size drops from `154 MB` to `< 10 MB` (and `< 3 MB` after `SEO-CWV-02`).
  - `npm run build` and `npm run lint` pass with zero errors.
* **Verification Method**: Run `du -sh dist` and `npm run build && npm run lint`.

---

### `SEO-CWV-02` — Convert Heavy PNGs to WebP & Eliminate CSS-Only LCP Heroes (`P1` | Pillar 2)
* **Target File(s)**: `src/assets/images/*`, `src/pages/*.jsx`, `src/pages/*.module.css`
* **Exact Implementation Spec**:
  1. Convert the 12 large PNGs (653 KB–1.03 MB each) and 21 icon PNGs (88 KB–148 KB each) in `src/assets/images/` to resized `.webp` assets (heroes `<= 1600px` wide at `<120 KB`; icons `128x128` at `<15 KB`).
  2. Download and locally host the external Unsplash photos used on `Home.jsx`, `Home.module.css`, and `About.jsx` as compressed `.webp` assets to eliminate external network dependencies.
  3. Convert CSS `background-image` hero banners on `Home`, `About`, `CorporateEvents`, `FlightBooking`, `Hotels`, `CarRental`, `Visa`, and `Promise` into `<img className={styles.heroBg} src={...} alt="..." fetchPriority="high" decoding="async" width={1600} height={900} />` behind the gradient overlay so browsers discover the LCP image in initial HTML.
* **Acceptance Criteria**:
  - Total image payload in `dist/assets/` reduced by >= 75%; zero external `images.unsplash.com` requests.
  - Every page hero uses an `<img>` element with descriptive `alt` and `fetchPriority="high"`.
* **Verification Method**: Inspect `dist/assets/` file sizes and verify network/LCP element in Chrome DevTools / Lighthouse.

---

### `SEO-CWV-03` — Image Dimensions, Lazy Loading & Mobile Responsiveness Verification (`P2` | Pillar 2)
* **Target File(s)**: `src/pages/*.jsx`, `src/components/layout/Navbar.jsx`, `src/pages/*.module.css`
* **Exact Implementation Spec**:
  1. Add explicit `width` and `height` attributes to every `<img>` element across all pages and `Navbar.jsx` logo to prevent CLS (`CLS < 0.05`).
  2. Add `loading="lazy"` and `decoding="async"` to all below-the-fold images.
  3. Audit all pages at `375x812` mobile and `1440x900` desktop viewports to fix any horizontal overflow (`scrollWidth > innerWidth`) or `<44px` tap targets.
* **Acceptance Criteria**:
  - All `<img>` tags have `width`, `height`, and descriptive `alt`.
  - Zero horizontal overflow at `375px` width across all routes.
* **Verification Method**: Automated Playwright viewport check across all routes at `375px` and `1440px`.

---

### `SEO-CONTENT-01` — Build `/contact` Page With EmailJS Form & NAP Block (`P1` | Pillars 3, 6)
* **Target File(s)**: `src/pages/Contact.jsx` (new), `src/pages/Contact.module.css` (new), `src/App.jsx`, `src/components/layout/Navbar.jsx`, `src/components/layout/Footer.jsx`
* **Exact Implementation Spec**:
  1. Build `Contact.jsx` with `SEO` metadata, `ContactPage` + `BreadcrumbList` JSON-LD, accessible EmailJS inquiry form (Inquiry Type, Name, Email, Phone, Company, Message) using existing `VITE_EMAILJS_*` env vars, and NAP/Business Hours/WhatsApp/Monk cards.
  2. Add `/contact` route in `src/App.jsx`, link in `Navbar.jsx` and `Footer.jsx`, and verify `CorporateEvents.jsx` line 145 CTA resolves to `/contact`.
* **Acceptance Criteria**:
  - `/contact` renders cleanly on desktop & mobile, validates form inputs, and integrates with EmailJS.
  - Clicking "Plan Your Event Today" on `/corporate-events` navigates to `/contact` cleanly.
* **Verification Method**: Render test + form validation check in browser; `npm run build`.

---

### `SEO-CONTENT-02` — Create B2B `/corporate-travel` & B2C `/luxury-concierge` Pillar Pages (`P2` | Pillars 3, 6)
* **Target File(s)**: `src/pages/CorporateTravel.jsx` (new), `src/pages/LuxuryConcierge.jsx` (new), `src/pages/Home.jsx`, `src/App.jsx`, `src/components/layout/Navbar.jsx`, `src/components/layout/Footer.jsx`
* **Exact Implementation Spec**:
  1. Create `/corporate-travel` targeting B2B corporate travel desk buyers (GST invoicing, negotiated rates, SLA support, comparison table, 4–5 FAQs).
  2. Create `/luxury-concierge` targeting B2C leisure/luxury buyers (custom itineraries, featured Bangalore & international escapes, 4–5 FAQs).
  3. Update `Home.jsx` to present a clean dual-funnel fork routing B2B visitors to `/corporate-travel` and B2C visitors to `/luxury-concierge`, and link the 3 featured itinerary cards to `/luxury-concierge` instead of `/about`.
* **Acceptance Criteria**:
  - Both routes exist in `App.jsx`, `Navbar.jsx`/`Footer.jsx`, `sitemap.xml`, and `prerender_routes.cjs`, with zero keyword cannibalization against `/flight-booking`, `/hotels`, `/car-rental`, `/corporate-events`, or `/visa`.
* **Verification Method**: Build + prerender inspection + internal link check.

---

### `SEO-CONTENT-03` — Add Service Page FAQs, Lateral Cross-Links & E-E-A-T Upgrade (`P2` | Pillar 6)
* **Target File(s)**: `src/components/common/FAQSection.jsx` (new), `src/pages/FlightBooking.jsx`, `Hotels.jsx`, `CarRental.jsx`, `CorporateEvents.jsx`, `Visa.jsx`, `About.jsx`
* **Exact Implementation Spec**:
  1. Create a reusable, accessible `<FAQSection faqs={...} />` component (using native `<details>`/`<summary>` or accessible button+region accordions) that pairs 1:1 with `buildFaqSchema(faqs)`.
  2. Add 4 buyer-focused FAQs + a "Related Services" internal-link grid + dual CTAs ("Chat with Monk" + "Request Quote -> `/contact`") to each of the 5 core service pages.
  3. Upgrade `About.jsx` with verified E-E-A-T blocks (pending user input for leadership bio, legal entity/registrations, and client proof).
* **Acceptance Criteria**:
  - Every `FAQPage` JSON-LD question/answer matches visible text in `<FAQSection>` verbatim.
  - Every service page links laterally to at least 2 related services and `/contact`.
* **Verification Method**: DOM inspection + Schema.org Validator check.

---

### `SEO-SEC-01` — Sanitize Monk Chat HTML & Decouple DOM Query Trigger (`P1` | Pillars 1, 6)
* **Target File(s)**: `src/components/chat/ChatWidget.jsx`, `src/context/ChatContext.jsx` (new), `src/App.jsx`, `src/pages/*.jsx`, `.env.example`
* **Exact Implementation Spec**:
  1. Replace `dangerouslySetInnerHTML` in `ChatWidget.jsx` `formatMessage` with safe React JSX rendering (escaping text and rendering `<strong>`, `<em>`, and `<a>` with `https:`/`mailto:`/`tel:` URL scheme allowlisting—preventing `javascript:` or HTML injection XSS).
  2. Introduce `ChatContext` (`openChat(prefillMessage?)`) so `FlightBooking`, `Hotels`, `CarRental`, `CorporateTravel`, `LuxuryConcierge`, and `Contact` open Monk via React state instead of `document.querySelector('[aria-label="Open chat"]')`.
  3. Update `.env.example` to document `VITE_GEMINI_API_KEY_B64` (matching `geminiService.js`) and note HTTP referrer restriction / optional proxy migration.
* **Acceptance Criteria**:
  - `dangerouslySetInnerHTML` is completely removed from `ChatWidget.jsx`.
  - Clicking any "Chat with Monk" CTA opens the widget via React context.
* **Verification Method**: Code inspection + XSS payload unit check in chat renderer + `npm run lint`.

---

### `SEO-GEO-01` — Add `public/llms.txt`, GEO Summary Blocks & Clean Footer NAP (`P2` | Pillar 7)
* **Target File(s)**: `public/llms.txt` (new), `src/components/layout/Footer.jsx`
* **Exact Implementation Spec**:
  1. Author `public/llms.txt` in clean Markdown detailing VoyageMonk's positioning, B2B & B2C services, Bengaluru headquarters + Pan-India/Global coverage, contact details, and canonical URL index.
  2. Replace placeholder `href="#"` social links in `Footer.jsx` with real LinkedIn/Instagram URLs provided by the user (or omit unlinked icons until provided) and expand footer navigation links across all core services.
* **Acceptance Criteria**:
  - `dist/llms.txt` is served cleanly at `https://voyagemonk.com/llms.txt`.
  - Zero `href="#"` dead links in `Footer.jsx`.
* **Verification Method**: `grep -rn 'href="#"' src/` returns zero matches; check `dist/llms.txt`.

---

### `SEO-OPS-01` — Env-Gated GA4 & Conversion Event Tracking (`P3` | Pillar 9)
* **Target File(s)**: `src/utils/analytics.js` (new), `src/App.jsx`, `src/components/chat/ChatWidget.jsx`, `src/components/layout/Footer.jsx`, `src/pages/Contact.jsx`, `.env.example`
* **Exact Implementation Spec**:
  1. Add `VITE_GA4_MEASUREMENT_ID` placeholder to `.env.example` (do NOT hardcode fake IDs).
  2. Dynamically load `gtag.js` only when `import.meta.env.VITE_GA4_MEASUREMENT_ID` is set and non-placeholder.
  3. Fire `page_view` on route changes and custom conversion events (`chat_open`, `lead_captured_monk`, `contact_form_submit`, `whatsapp_click`, `phone_click`, `email_click`).
* **Acceptance Criteria**:
  - With placeholder/empty env var, zero GA network calls fire.
  - With a valid `G-` ID, `page_view` and conversion events fire cleanly.
* **Verification Method**: DevTools Network check with and without `VITE_GA4_MEASUREMENT_ID`.

---

### `SEO-OPS-02` — External Search Console, Bing, GBP & Digital PR Execution (`P3` | Pillars 7, 8, 9)
* **Target**: External Dashboards (GitHub Pages Settings, GoDaddy DNS, Google Search Console, Bing Webmaster Tools, Google Business Profile, Directories)
* **Exact Implementation Spec**: Follow SOPs 1–4 in Section 5 of `voyagemonk-seo-masterplan.md` after production deploy.
* **Acceptance Criteria**:
  - GitHub Pages **Enforce HTTPS** enabled (`http://` and `www` redirect 301 to `https://voyagemonk.com`).
  - `sitemap.xml` shows "Success" in GSC & Bing Webmaster Tools; GBP verified for Bengaluru.
* **Verification Method**: Live `curl -I http://voyagemonk.com` redirect check + GSC/Bing/GBP dashboard status.
