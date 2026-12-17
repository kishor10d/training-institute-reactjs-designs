# CampusNexus website

*From Campus to Corporate.* A React + TypeScript site with **three designs** of the same content, for the client to choose from:

| Design | URL | Look |
| --- | --- | --- |
| **A · Bright Bridge** | `/` | Light and airy. The logo's swoosh becomes the path from Campus to Corporate. |
| **B · Launchpad** | `/design-b` | Dark navy space: an orbit hero, a "flight plan" timeline and a sunrise call-to-action. |
| **C · Hybrid** | `/design-c` | A's light site with B's orbit hero, flight plan and starfield page headers. |

Every page exists in all three designs. A floating **Design** switcher (bottom left) jumps between them on the same page.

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

Home · About · Programs (finder + 60-second quiz) · Program detail (`/programs/:slug`) · Internships · Placements · For colleges · Hire talent · Corporate training · Life at CampusNexus · FAQ · Verify certificate · Blog + article · Contact · Privacy/Terms ("coming soon") · 404.

## Forms

The forms are **frontend-only** for now: they validate the input, then open the visitor's email app with the details filled in, addressed to `site.email`. Forms: counselling, internship application, college partnership, hiring enquiry and contact. Their fields are in `src/shared/data/forms.ts`. To send them to a backend later, replace the `mailto:` step in `src/shared/components/forms/FormView.tsx`.

## Content to replace before launch

All content lives in `src/shared/data/`. Anything marked **TO CONFIRM**, **SAMPLE** or **DRAFT** is a placeholder. Nothing on the site makes up real numbers, partners or student stories.

| What | Where | Now |
| --- | --- | --- |
| Email for enquiries | `site.ts` → `email` | `info@campusnexus.in` (TO CONFIRM) |
| Phone, WhatsApp | `site.ts` → `phone`, `whatsapp` | empty, so the links are hidden |
| Centre address | `site.ts` → `address` | "Centre address will be published soon" |
| Social links | `site.ts` → `socials` | empty, so they are hidden |
| Headline figures | `site.ts` → `stats` (set `value`) | `XX,XXX+` placeholders |
| Hiring partners | `site.ts` → `partners` | "Partner logo" placeholders |
| Programs, durations, syllabus | `programs.ts` | 8 sample programs, duration "X months" |
| Placement stories | `content.ts` → `stories` | 3 samples (need written consent) |
| FAQ answers | `content.ts` → `faqs` | draft answers |
| About copy, mission, vision | `content.ts` → `about` | draft |
| Life photos | `content.ts` → `lifeGallery` + `public/life/` | "Photo coming soon" tiles |
| Blog posts | `content.ts` → `posts` | 3 sample articles |
| Privacy policy, terms | `nav.ts` → `upcomingPages` | "coming soon" pages |
| Certificate verification | `VerifyPage` in `src/shared/pages/CompanyPages.tsx` | explains it is being set up, links an email |

## Going live

1. Pick a design. To make B or C the main site, point the first `designRoutes('', …)` in `src/routes.tsx` at that design.
2. Hide the switcher: `src/shared/features.ts` → `designSwitcher: false`.
3. Allow search engines: remove the `robots` meta tag in `index.html` and the `Disallow: /` line in `public/robots.txt`.
4. Deploy. `vercel.json` (Vercel) and `public/_redirects` (Netlify) send every URL to the app.

## Code map

```
src/
  routes.tsx              all routes, created once per design
  shared/
    data/                 content (site, programs, content, nav, forms, designs)
    kit/                  design kit: each design gives its tokens, buttons, page hero, journey, CTA
    pages/                pages shared by all designs (they take on the active design's kit)
    sections/             reusable sections (program finder, quiz, constellation, FAQ, gallery …)
    components/           logo, SEO tags, design switcher, forms
    motion/               scroll reveals, metallic text, starfield, orbit, draw-on-scroll paths
  designs/
    a/  b/  c/            each: Shell (header + footer), HomePage, kit
public/brand/             logo cut-outs (full / compact, light for dark backgrounds)
branding/                 original logo + PNG exports
```
