# Thomas Dental SEO audit

**Audit date:** December 27, 2026  
**Site reviewed:** `https://thomasdentalflorida.com/`  
**Production changes:** Owner approved pushing the reviewed technical changes to GitHub and deploying them to Vercel after verification.

## Summary

The live site is crawlable and serves pre-rendered page content, rather than depending on Google to execute the client-side app before it can read the page. The apex HTTPS homepage returns 200, all seven registered public pages return 200, and an invalid route returns 404. The current sitemap is readable and, according to the Search Console screenshot supplied by the owner, was processed successfully with seven discovered pages.

The confirmed source-level issue was that the checked-in `public/robots.txt` disallowed all crawlers, even though the build script replaced it with an environment-specific production file. This was a dangerous mismatch for alternate build/deploy paths. The source file now reflects the production policy; non-production prerenders still intentionally disallow crawling. Other low-risk changes shorten the homepage title/description, remove an unverified legal business name from JSON-LD, and avoid loading Google Fonts twice.

The main remaining organic-search opportunity is content structure: services are currently grouped into one accordion page instead of having distinct, substantial pages. New treatment copy must be reviewed by Dr. Thomas before publication. This report includes draft page copy for that review.

## Findings by priority

### High priority — source robots policy contradicted the deployed policy

- **Found:** The tracked `artifacts/thomas-dental/public/robots.txt` said `Disallow: /`. The prerender script generated a permissive production file only when `VERCEL_ENV=production`.
- **Verified:** Read both the tracked file and `scripts/prerender.mjs`; fetched production `robots.txt`, which currently returns 200 and allows all except `/api/`, with the canonical sitemap URL.
- **Why it matters:** A build path that skips or fails to run prerender could accidentally ship the tracked deny-all file.
- **Change made:** Updated the tracked file to match the production crawl policy. The prerender script still emits `Disallow: /` for non-production output, which is appropriate for preview builds.
- **Expected impact:** Removes the risk that a production-like build blocks search crawlers.
- **Manual action:** None for the code change. Keep preview deployments protected from indexing.

### Medium priority — service topics are not separate landing pages

- **Found:** `/services` contains eight procedure summaries in expandable panels. The public sitemap has seven URLs total and no dedicated treatment pages.
- **Verified:** Reviewed the route registry, rendered services page, and sitemap.
- **Why it matters:** A single general page has limited opportunity to answer specific local searches such as dental implants or veneers in Boca Raton. It also makes it harder to offer topic-specific titles, metadata, and internal links.
- **Recommendation:** Add only pages for treatments and technology the office currently provides, with enough original educational value to help patients. Avoid thin pages, unsupported outcome claims, and location doorway pages.
- **Change made:** No clinical page was published. Draft copy is in `SEO_CONTENT_DRAFTS_FOR_REVIEW.md`.
- **Expected impact:** Potentially improves relevance for specific service searches after approval, publication, crawl, and indexing; rankings are not guaranteed.
- **Manual action:** Dr. Thomas should verify every treatment description, limitations, candidacy language, technology use, and the services actually offered before any draft is published.

### Medium priority — homepage title and description could be more focused

- **Found:** The homepage title was 60 characters and its meta description was 208 characters. The message included the practice and location, but the description was longer than the requested concise search snippet.
- **Verified:** Read the prerendered production HTML and the page metadata registry.
- **Change made:** Changed the homepage title to `Dentist in Boca Raton, FL | Thomas Dental` and used the supplied concise description about general, cosmetic, and implant dentistry with Dr. Thomas.
- **Expected impact:** Gives searchers a short, location-led result title and a tighter summary. Google may still rewrite snippets.
- **Manual action:** Review whether “implant dentistry” accurately describes the practice's current service scope before deployment.

### Low priority — structured data contained an unverified legal name

- **Found:** Dentist JSON-LD stated `legalName: Thomas Dental, PLLC`; the business details supplied for this audit identify the practice as Thomas Dental but do not verify that legal entity name.
- **Verified:** Compared the code against the supplied business facts.
- **Change made:** Removed the unverified `legalName`. The schema continues to include the visible brand name and the existing, consistent address, phone, site URL, hours, social links, Person, WebSite, WebPage, and service catalog data. No aggregate review/rating markup is present.
- **Expected impact:** Reduces the chance of publishing unsupported organization details in structured data.
- **Manual action:** If `Thomas Dental, PLLC` is the confirmed registered entity and should be represented, provide/confirm it before restoring that field.

### Low priority — duplicate Google Fonts stylesheet requests

- **Found:** Inter and Montserrat were requested once in `index.html` and again through an `@import` at the top of `src/index.css`.
- **Verified:** Read both files.
- **Change made:** Removed the CSS import and combined both families into one preconnected stylesheet link with `display=swap`.
- **Expected impact:** Avoids the duplicate stylesheet request and lets font CSS be discovered from the document head. No measured Core Web Vitals change is claimed.
- **Manual action:** None.

### Low priority — Google reviews link used a broad search query

- **Found:** The homepage review button opened a Maps search by business name, which is less precise than opening the verified business listing directly.
- **Verified:** Google Maps resolves the listing to place ID `ChIJI_Z8gwYe2YgRuu0D4EC6dgE`, named “Thomas Dental - George J. Karr, DDS - Chase J. Thomas, DMD,” at the practice address.
- **Change made:** The homepage review link and Dentist `sameAs` now point to that exact Google Maps listing.
- **Expected impact:** Makes the connection between the practice website and its Google Business Profile more direct.
- **Manual action:** None for the URL. The owner should still confirm the listing and its hours in the Business Profile dashboard.

### Low priority — local source and page previews

- **Found:** The homepage uses a responsive Unsplash hero image and gives it high fetch priority. Below-the-fold practice photos use WebP, explicit dimensions, and lazy loading. The local page source contains useful alternative text for the handshake and dentist photos; the ocean hero is correctly decorative.
- **Verified:** Inspected the prerendered HTML and image references. The hero image returned HTTP 200 from Unsplash; the local WebP files are valid images.
- **Change made:** No image redesign or re-encoding was needed. The existing fetch priority, responsive source set, explicit dimensions, and lazy loading are retained.
- **Expected impact:** Current code already applies several basic image performance and layout-shift safeguards.
- **Manual action:** Review Search Console/PageSpeed field metrics after publishing. The local static full-page preview did not eagerly load one image marked lazy, so that screenshot alone is not evidence of a production image failure.

## Verified technical checks

| Area | Result |
| --- | --- |
| Preferred apex HTTPS homepage | `200`, no redirect |
| HTTPS www homepage | `308` to apex, then `200` |
| HTTP apex homepage | `308` to HTTPS apex, then `200` |
| HTTP www homepage | `308` to HTTPS www, then `308` to HTTPS apex, then `200` |
| Public routes | `/`, `/about`, `/services`, `/new-patients`, `/contact`, `/privacy`, `/accessibility` each returned `200` |
| Unknown route | Returned `404` |
| Robots | `200`; production response allows crawling, excludes `/api/`, and names `https://thomasdentalflorida.com/sitemap.xml` |
| Sitemap | `200` XML; seven canonical apex URLs, corresponding to the seven registered pages |
| Server-rendered content | Each public route is prerendered into HTML; the build asserts one H1, title, canonical, robots directive, JSON-LD, and non-empty root |
| Canonicals | Generated from one preferred apex origin and the registered route path |
| Structured data | Dentist, Person, WebSite, WebPage and dental-service OfferCatalog; no self-serving aggregate rating/review markup |
| Business information | Public website and structured data use Thomas Dental, 1590 NW 10th Ave #400, Boca Raton, FL 33486, and (561) 368-9966 |
| Search Console | Owner-provided screenshots show the sitemap processed successfully (last read Dec 25, 2026), seven discovered pages, and homepage indexed |

Redirect codes and destinations were checked using live HTTP requests. Google Search Console's historic indexing report is not treated as current deployment evidence.

### Hosting and domain routing

The current live redirect chain is consistent with the preferred apex domain. A prior provider check for this project found the Cloudflare zone active with apex and `www` records pointing to Vercel as DNS-only records and no Cloudflare redirect rulesets. Vercel is responsible for the permanent `www`-to-apex redirect. The Vercel project settings were not changed during this audit; the owner had already saved the apex-primary mapping. No redirect loop or extra www-to-apex hop is present.

The tracked root `vercel.json` builds the Thomas Dental Vite artifact to its prerendered static output and sets `trailingSlash` to `false`. It contains no custom redirect or rewrite rules that compete with the domain mapping. Vercel's `VERCEL_ENV` is consumed by the prerender script to make production pages indexable and previews `noindex`.

## Local competitor observations

These are observations about public websites, not proof of Google ranking positions or a claim that these practices are the only competitors:

- **Alman & Katz Advanced Cosmetic & Family Dentistry** (`almanandkatzdmd.com`) uses a location-led title and homepage heading, repeats its Boca Raton location, and links to distinct family, cosmetic, restorative, emergency, and sedation treatment topics.
- **Mission Bay Family Dentistry** (`missionbaydentist.com`) uses “Dentist in Boca Raton, FL” in its page heading and gives dedicated sections to implants, whitening, emergency care, and other service areas.
- **Spodak Dental Group** (`spodakdental.com`) was identified in public local-business results, but automated page retrieval was blocked by a browser check. No claims about its page content are included.

**Opportunity:** Thomas Dental already has strong location and practice identity signals. Build on them with accurate, useful treatment pages that connect to the existing contact and new-patient paths. Do not copy competitor wording or treat third-party ranking lists as Google ranking reports.

**Sources:** [Alman & Katz](https://almanandkatzdmd.com/), [Mission Bay Family Dentistry](https://www.missionbaydentist.com/), [Spodak Dental Group](https://www.spodakdental.com/). Their observed page content is not evidence of their search positions.

## Items that require owner or account access

- **Google Search Console:** Owner-provided screenshots dated Dec 27, 2026 show 234 clicks, 1.9K impressions, 12.3% average CTR, and 11.7 average position for the selected three-month range. The page-indexing report shows seven indexed pages and four not-indexed pages across “Page with redirect,” “Crawled - currently not indexed,” and “Duplicate, Google chose different canonical than user.” The screenshot identifies the sole URL under “Crawled - currently not indexed” as `http://thomasdentalflorida.com/` (last crawled Oct 17, 2026). A live request now returns a permanent 308 directly to `https://thomasdentalflorida.com/`, which returns 200. The duplicate-canonical report shows zero affected pages. The homepage inspection says “URL is on Google.” This is consistent with Google retaining an older crawl result for the HTTP variant; Google’s live test in Search Console is still needed to confirm what Googlebot sees now.
- **Google Business Profile:** The agent cannot edit or inspect the owner's dashboard. Verify the regular Friday hours there: the website says “By Appointment Only,” while public search data has at times displayed Friday as closed. Confirm the intended booking availability and synchronize the profile if needed. The site now links directly to the public listing identified by Google Maps place ID.
- **Business identity:** Confirm legal business name, exact official social profile URLs, and whether the address should be styled as “Avenue, Suite 400” or “Ave #400” in listings.
- **Performance field data:** The owner-provided Core Web Vitals screenshot says there is not enough usage data in the last 90 days for mobile or desktop. No LCP, INP, or CLS measurements can be reported from that screenshot. Run PageSpeed Insights/Lighthouse for lab diagnostics and review field data when enough real-user data accumulates.
- **Structured-data validation:** The generated JSON-LD parses as valid JSON and its canonical IDs are consistent. A Google Rich Results Test and Schema.org validator were not run, so this is not a claim of validator approval.
- **Google Maps security settings:** No Cloudflare security dashboard setting was changed or independently audited in this pass. Production pages and assets were publicly fetchable by the test requests.

## Prioritized 30 / 60 / 90-day plan

### First 30 days

1. Review and approve the draft page language in `SEO_CONTENT_DRAFTS_FOR_REVIEW.md`.
2. Confirm Friday booking availability, address formatting, and official profile links in Google Business Profile.
3. In Search Console, use Test Live URL on `http://thomasdentalflorida.com/` and confirm Google sees the redirect to HTTPS. The duplicate-canonical report currently has zero affected pages; monitor the sitemap rather than repeatedly resubmitting it.
4. Confirm which service topics should have their own page, based on actual services and patient questions.

### Days 31–60

1. Publish approved service pages with unique metadata, one H1, helpful treatment explanations, limits/alternatives, internal links, and appointment calls to action.
2. Add those routes to the page registry and let the existing prerender/sitemap generation include them automatically.
3. Use Search Console page/query reports to identify pages with impressions but weak clicks or rankings; edit based on actual query data.
4. Check mobile page speed and Core Web Vitals in Search Console/PageSpeed Insights.

### Days 61–90

1. Refine the best-performing service pages using actual impressions, clicks, and appointment inquiries.
2. Review Business Profile completeness, categories, services, hours, photos, and review link manually.
3. Check local listing consistency for practice name, address, phone, and website.
4. Recheck crawl errors, soft 404s, canonicals, and Core Web Vitals after the content changes.

## Modified files

- `artifacts/thomas-dental/public/robots.txt` — aligned the checked-in policy with the generated production robots policy.
- `artifacts/thomas-dental/src/lib/site-pages.ts` — refined homepage search title and description.
- `artifacts/thomas-dental/src/lib/seo.ts` — removed an unverified legal name from JSON-LD.
- `artifacts/thomas-dental/src/lib/practice-info.ts` — recorded the verified Google Maps listing URL.
- `artifacts/thomas-dental/src/components/PatientReviews.tsx` — linked directly to the verified Google Maps listing.
- `artifacts/thomas-dental/index.html` — consolidated Google Fonts into one stylesheet request.
- `artifacts/thomas-dental/src/index.css` — removed the duplicate font import.
- `SEO_AUDIT_REPORT.md` — this audit report and verified limitations.
- `SEO_CONTENT_DRAFTS_FOR_REVIEW.md` — unapproved service copy for the practice owner's clinical review; not part of website pages or sitemap.
- `.agents/memory/MEMORY.md` and `.agents/memory/seo-content-guardrails.md` — project-specific safeguards for future clinical SEO edits.

## Deployment boundary

The owner explicitly approved pushing the verified changes and deploying them to production. Verify the Vercel deployment and live pages after the push; no clinical service-page drafts are included in the release.
