# Freedom Movers SEO implementation

The work is local. Production and external profiles have not been changed by this SEO update.

## Initial audit

- The live site uses Next.js App Router and GitHub Pages static export. Services and cities use generated slug routes. Booking and the browser-local CRM were client-side workflows. The working tree already contained a separate, uncommitted Prisma-backed inquiry endpoint and CRM work.
- The live homepage HTML was readable by crawlers but the old business graph mixed Miramar with Pennsylvania coordinates and included an unverified review aggregate, price band and address details. Public text used “Freedom Moving” and the footer promoted a Southampton Yelp profile. Current Florida registration, public reviews and profile ownership were unverified.
- The static sitemap included trailing slashes and the booking flow. Most pages lacked canonical links and detailed share metadata. The resource center was a placeholder. City pages reused the same description and FAQs, and service pages had generic sections and limited process detail.
- The audit found dead footer policy links and an absent homepage background image. The contact page embedded a map with a hardcoded browser key. Forms could show success without delivering anything. The repository supplied no site analytics configuration or automated test command.
- The image library was roughly 20 MB, including about 1.4 MB for the image actively requested by the mailer. Some service photo paths were only data fields and unused by the page. Image provenance was unavailable. Desktop dropdown buttons, JS-only FAQ answers and mobile contact access offered concrete accessibility improvements.

## Implemented

| Area | Changes and files |
| --- | --- |
| Business signals | `src/data/business.ts`, `src/app/layout.tsx`, contact and about pages, nav and footer. Central name, domain, published phone/hours and logo. Removed outdated social promotion, unsupported rating totals and credentials. |
| Crawl architecture | `src/lib/seo.ts`, `src/components/SeoContent.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/not-found.tsx`. Absolute canonicals, share metadata, valid generated sitemap with slashless inner URLs, crawler access and a helpful missing-route view. Existing service, city and mailer paths were retained. The postbuild script removes generated placeholders for inactive routes so Pages uses its HTTP 404 fallback. |
| Structured data | One stable MovingCompany and WebSite identity plus homepage WebPage, connected Service and WebPage nodes, BreadcrumbList and BlogPosting. No fabricated reviews, address, ratings, prices or credentials. Visible FAQs use native HTML and receive no FAQ rich-result markup. |
| Commercial content | Updated homepage, existing city and service routes, new `/services` and commercial page, `src/data/local-planning.ts` and `src/data/service-planning.ts`. Added city-specific access guidance, estimate factors and calls to action. |
| Resources | `/blog`, article routes for Miramar costs, choosing a mover and the moving day checklist; `src/data/articles.ts`. Visible dates, agency references, comparison table, and links to relevant services, cities, tools and quote intake. |
| Tools | `/moving-tools`, `src/components/MovingTools.tsx`, `src/lib/moving-estimates.ts`. Box counts and suggested minimum truck cubic capacity from planning assumptions, plus an interactive five-stage checklist. The money estimate uses an owner-approved pricing interface and returns no result when rules are absent. |
| Cases | `src/data/case-studies.ts`, `src/components/CaseStudies.tsx`, `/moving-stories`. Add a verified job with general location, inventory, crew, duration, challenge, resolution and approved media or feedback. Only a published entry shows on city and service pages and activates the collection in the sitemap. Keep permission records and personal data outside the repository. |
| Conversion | `/estimate`, reusable quote links, mobile contact bar, intake components and existing inquiry endpoint. The static build offers tap-to-call and directions on what to share. The server build shows forms when configured and reports success only after successful API response. The older online booking flow remains a planning summary with honest phone follow-up. |
| Accessibility and payload | Skip link, labelled mobile navigation, native FAQs, logical headings, labelled calculators and live result text, high-contrast CTAs, responsive WebP variants, image dimensions and reduced third-party loading. |
| Tracking | `src/components/Analytics.tsx`, `src/lib/analytics.ts`, `.env.example` and Pages workflow variables. Optional GA4 with explicit page views, phone taps, quote starts, successful submits and calculator use. The site sends event names and tool ID, with query strings excluded from explicit page view URLs. |
| Privacy and admin | Public-facing privacy summary replaces an old broken footer URL. The browser-local CRM is development-only pending authenticated hosting. Shared quotes and the planner are outside the sitemap and marked noindex. No analytics initializes from a direct visit to these routes. |

## Competition and AI search

The sampled search results covered Miramar movers and moving companies, Pembroke Pines, Broward local movers, Miramar apartment moving and Broward commercial moving. This was a public snapshot rather than a geolocated rank or Google Maps report.

- Lee’s Miramar page provides a short quote entry point, service-area breadcrumbs, a rate-and-scope table, credentials and review evidence. Match its clarity using owner-approved scope and pricing details. [Lee’s Miramar page](https://leesmoving.com/service-area/miramar/)
- Popeye’s exposes county and state credential verification, differentiated quote options, commercial links and fleet imagery. Verified local credentials and original move photos would strengthen Freedom Movers’ own pages. [Popeye’s Miramar page](https://popeyesmovingcompany.com/miramar-movers/)
- Good Greek publishes a dedicated Pembroke Pines page. Muvr appeared for Miramar apartment searches. The local opportunity is an accurate building-access checklist backed by real examples and clear estimate inputs. [Good Greek](https://greekmoving.com/local-mover-pembroke-pines/) · [Muvr](https://www.muvr.io/moving/miramar-fl/apartment-movers/)
- Forward Van Lines links office moving to other business services, moving resources and reviews. A verified office project and a scoped office quote guide would make the Freedom Movers commercial page more useful. [Forward Van Lines](https://www.forwardvanlines.com/office-moves/)
- Competitor Core Web Vitals, backlink totals and schema completeness were not established. Public agency links and review evidence were assessed as publisher-provided signals.
- Current Google guidance centers on normal crawlability, indexability and useful content. The implementation uses visible answers and supporting material. Keep AI monitoring alongside conventional query and lead tracking. [Google Search Central AI guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## Measurement and profile setup

1. Create or verify a Search Console Domain property for `freedommovers.co` via DNS TXT, or use a URL-prefix property and set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. Set `NEXT_PUBLIC_BING_SITE_VERIFICATION` for site-tag verification in Bing Webmaster Tools. Apply these as GitHub repository Actions variables for a future approved build. [Search Console verification](https://support.google.com/webmasters/answer/9008080)
2. After deployment, submit `https://freedommovers.co/sitemap.xml` to both search platforms. Inspect homepage, Miramar, Pembroke Pines, commercial and one guide. Compare declared and chosen canonicals and verify preferred HTTPS hostname behavior. Use the reports for index coverage, queries and mobile field performance.
3. To enable GA4, set the owner’s `NEXT_PUBLIC_GA4_ID`. Review applicable privacy and consent requirements and disable Enhanced Measurement form, outbound click and history collection before enabling the explicit events. Check DebugView using synthetic inputs. Mark `generate_lead` as a key event and track `phone_click` separately as a call-intent signal. Confirm actual calls and bookings with owner records.
4. For autocomplete, configure a referrer- and API-restricted browser key via `NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY`. Manual address entry is the fallback.
5. To enable the server form, configure Next.js server hosting, `DATABASE_URL`, `CRM_INTAKE_ORGANIZATION_ID`, approved origins and the checked-in migrations. Set platform-level rate limits on public intake. Test staging persistence, deduplication, response delivery and notification handling before turning on public forms. Keep CRM staff access authenticated and server-side before enabling a hosted admin.

### Owner checklist for external listings

- **Google Business Profile.** Verify ownership and the correct real-world name, primary category, service area, hours and phone. Confirm address-display eligibility for the business model. Audit for a duplicate or previous Pennsylvania listing, review options through Google support, and confirm the correct canonical website and estimate links. Add approved crew, vehicle and equipment photos. Request honest reviews from all eligible customers without incentives or gating. [Business Profile guidelines](https://support.google.com/business/answer/3038177) · [Local ranking guidance](https://support.google.com/business/answer/7091)
- **Yelp, Bing Places and Apple Business Connect.** Claim the matching profile, correct its current service area and contact details, and resolve duplicate or outdated entries with the platform. Avoid presenting a Pennsylvania review profile as a Florida listing. Verify category, service radius and destination URL.
- **Citations and links.** Begin with official credential listings and accurate local chamber or association listings if eligible. Earn relevant links through verified community relationships, neighborhood move guides, local resource pages and real projects. Avoid paid link schemes and mass directory submissions.

## Performance and verification

- The mailer’s previously used asset was about 1.4 MB. Its mobile, medium and large WebP variants are approximately 22 KB, 64 KB and 110 KB. The navigation logo dropped from about 66 KiB to 8.9 KiB. These figures describe the measured asset files.
- In a simulated mobile Lighthouse run, the current live homepage scored 97 performance, 90 accessibility and 100 SEO, with 1.81 s LCP and 0 CLS. The local static preview scored 100 in all three categories, with 1.71 s LCP and 0 CLS. Environments differ. No equivalent production field data or INP measurement was available, so these results do not establish a production Core Web Vitals improvement.
- Browser and build checks are summarized below. A local Chromium load does not substitute for field LCP, INP or CLS, and should not be compared with an Internet-hosted baseline as a like-for-like metric.
- The production-equivalent GitHub Pages Turbopack build and a server-hosted production Webpack build succeeded. TypeScript and lint exited successfully. Five existing unused-code warnings remain in the CRM and Twilio modules. The repository has no existing automated test suite.
- Chromium checked 26 canonical pages and 37 distinct internal destinations, with no missing internal links or fragment targets. Axe reported zero violations in the selected WCAG A/AA rules on the 26 canonical pages. Layout checks used 390 px throughout and sampled 320 px plus desktop navigation at 1440 px. It verified unique titles and descriptions, one primary heading, canonical and Open Graph URL alignment, robots, mobile navigation, the mailer, calculator and checklist, and FAQs with JavaScript disabled. A test crawl parsed 64 JSON-LD blocks and checked service graph identities. External structured-data eligibility checks and search-engine inspection remain release tasks.
- A real local PostgreSQL run applied both migrations. Browser testing checked required fields, error and retry behavior, successful persistence, idempotent duplicate handling and spam honeypot rejection. Test analytics accepted event names while excluding customer fields and query parameters. Static quote CTAs reached a working phone link. Actual calls, staff notifications and production database delivery were outside the test.
- The exported artifact was checked for the previously hardcoded Maps key, database configuration variables, test tracking IDs and synthetic customer names. The checks found no matches. Requests for the disabled CRM and the empty case-study route returned a tested HTTP 404 on the static preview.

## Remaining information from the owner

- Confirm the existing phone and hours, legal and public business name, contact email, public address policy, FDACS and any applicable county registration, insurance details and interstate authority before adding them to the front end.
- Confirm dispatch coverage for the seven requested cities without existing pages, along with condo, packing, labor-only, storage, specialty-item and long-distance scope. Supply real, permissioned review links, photographs, verified team details and customer-approved projects.
- Supply pricing rules, minimums, travel rules and common surcharges before any dollar-range calculator goes live. Confirm whether Spanish-language estimating and move coordination are available before translation.
- Confirm GA4, Search Console, Bing and profile access, and designate a staging inquiry database and staff delivery workflow. The current GitHub Pages launch path uses phone intake.
- Verify robots, canonicals, redirects and 404 statuses on the preferred live host after an approved release. Static host redirect rules are outside the code’s control.

## 30, 60 and 90 days

- **30 days.** Verify credentials and listings, collect a comparable Search Console and conversion baseline, review crawled URLs, record calls and connect owner-approved photos.
- **60 days.** Publish one documented local move and an apartment access guide. Confirm the price methodology and any staffed Spanish service. Review local impressions, call intent and close rates by landing page.
- **90 days.** Compare branded and nonbranded queries, inspection samples, Maps profile interactions and qualified leads with the baseline. Expand proven location or service coverage using verified projects and municipal or building guidance. Review field Core Web Vitals by page group.
