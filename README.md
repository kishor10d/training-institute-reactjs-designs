# CampusNexus website

*From Campus to Corporate.* The CampusNexus website, built to the client's **Website Developer Brief** in the **Design B ("Launchpad")** look the client chose. It is a React + TypeScript single-page app.

> **CampusNexus** is a professional technical training, internship and career development partner that connects campuses with corporate expectations. *A venture of Xcel Tech.*

## Run it

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

> Windows note: `package.json` swaps Rollup's native binary for `@rollup/wasm-node`
> (`overrides`), so the build also works where Windows Application Control blocks
> native `.node` files.

## Pages

The main menu follows brief §2: Home · About Us · Programs · Internships · For Colleges · For Companies · Our Trainers · Contact Us.

| URL | Page |
| --- | --- |
| `/` | Home, with the 14 sections of brief §9 in order |
| `/about` | About CampusNexus, "A Venture of Xcel Tech", impact (coming soon) |
| `/programs` | The three pillars and the course catalogue |
| `/programs/technical-training`, `/programs/aptitude-employability` | Pillar pages (brief §3.4) |
| `/programs/:slug` | A course page with every field from brief §3.7 (only for confirmed courses) |
| `/internships` | The internships pillar, the application form and the Internship Policy topics |
| `/for-colleges` | Institutional solutions, the 5-step delivery process and the partnership form |
| `/for-companies` | Company page and hiring enquiry form |
| `/trainers` | Our Trainers |
| `/faq` | FAQs (brief §3.12) |
| `/contact` | The three enquiry routes, the student form and a general form |
| `/program-terms`, `/fee-refund-policy`, `/certificate-policy`, `/internship-policy`, `/placement-support-disclaimer`, `/privacy`, `/terms` | Policy pages (brief §6) |

Old addresses redirect: `/colleges` → `/for-colleges`, `/hire` → `/for-companies`, and `/design-b/...`, `/design-c/...` → the same page.

### Hidden pages

These pages are kept in the code but switched off in `src/shared/features.ts`: Placements, Life at CampusNexus, Blog, Verify certificate, Corporate training and the quiz. While a flag is off, the page has no route and nothing links to it. Set the flag to `true` to bring it back.

## "Coming soon" until the client supplies it

Brief §4 and §10 say nothing may be invented. Every section below shows an honest "Coming soon" panel, listing what it will contain, until its data is filled in. Then it renders the real content automatically.

| Section | Fill in | File |
| --- | --- | --- |
| Courses | `programs` (set `confirmed: true` on each real course) | `src/shared/data/programs.ts` |
| Pillar details: curriculum, duration, mode, eligibility, outcomes | `pillars[].details` | `src/shared/data/programs.ts` |
| Trainers (real photo, verified credentials, consent) | `trainers` | `src/shared/data/content.ts` |
| Projects (mark each as sample or student work) | `projects` | `src/shared/data/content.ts` |
| Partners (with permission, nature, year, completed or ongoing) | `partnerships` | `src/shared/data/content.ts` |
| Testimonials (with consent) | `testimonials` | `src/shared/data/content.ts` |
| Impact figures (shown only when **all** are real, with a period) | `stats`, `statsPeriod` | `src/shared/data/site.ts` |
| Policy text | `policies[].body` | `src/shared/data/nav.ts` |

The 8 sample courses stay hidden. To preview the course page layout, set `samplePrograms: true` in `features.ts`; it labels every course "Sample course — not yet confirmed".

## Details to confirm (brief §10)

| What | Where | Now |
| --- | --- | --- |
| Enquiry email | `site.ts` → `email` | `info@campusnexus.in` (TO CONFIRM) |
| Phone, WhatsApp, address, business hours, social links | `site.ts` | empty, so they are hidden or shown as "to be announced" |
| Live web address (for canonical URLs) | `site.ts` → `url` | empty |
| Xcel Tech website link | `site.ts` → `parent.url` | empty, so the name is shown without a link |
| FAQ answers (DRAFT; they say only what the brief states) | `content.ts` → `faqs` | to approve |
| For Companies copy (kept from the first version) | `content.ts` → `hire` | to approve |

## Forms

The forms are **frontend-only** for now. They validate the input, then open the visitor's email app with the details filled in, addressed to `site.email`. Every form shows a privacy notice and asks for consent. A hidden honeypot field catches simple spam bots.

| Form | Fields (brief §3.13) |
| --- | --- |
| Student | name, mobile, email (optional), course or area of interest, current qualification, preferred mode |
| College | institution, contact person, designation, department, email, phone, requirement, expected timeline |
| Internship | name, mobile, email (optional), college, qualification, area of interest, preferred mode |
| Company | name, company, email, phone, need, roles |
| General | name, email, phone, topic, message |

The fields are defined in `src/shared/data/forms.ts`. To send forms to a backend later, replace the `mailto:` step in `src/shared/components/forms/FormView.tsx`.

## Going live

1. Fill in the details above and remove the samples.
2. Allow search engines: remove the `robots` meta tag in `index.html` and the `Disallow: /` line in `public/robots.txt`.
3. Set `site.url`. Then add a `sitemap.xml` and analytics (both deferred for now).
4. Deploy. `vercel.json` (Vercel) and `public/_redirects` (Netlify) send every URL to the app.

## Code map

```
src/
  routes.tsx              all routes, redirects and hidden-page switches
  site/                   the site frame and look: Shell, Header/Footer (chrome), kit.tsx (styles,
                          button, page hero, delivery-process timeline, closing band), HomePage
  shared/
    data/                 content: site, programs (pillars + courses), content, nav (menu + policies), forms
    features.ts           switches for hidden pages and sample courses
    kit/                  the kit context: pages read the site's styles and components from it
    pages/                all inner pages
    sections/             reusable sections: proof.tsx (trainers, projects, partners, testimonials,
                          coming-soon), programs, FAQ, basics
    components/           logo, SEO tags, forms
    motion/               scroll reveals, starfield, draw-on-scroll paths (respects reduced motion)
public/brand/             logo cut-outs (full / compact, light for dark backgrounds)
branding/                 original logo + PNG exports
```
