# RSB Builders & Developers

A lightweight website for **Rupesh S Bagad**, with a cinematic homepage and six standalone project pages.

**Website:** https://bpiyush.github.io/rsb/  
**Repository:** https://github.com/bpiyush/rsb

## Run locally

The site uses plain HTML, CSS, and JavaScript with no runtime dependencies or API keys. Use Node.js 22 or newer.

```sh
npm run dev
```

Open http://127.0.0.1:4173/rsb/. The command generates the static pages before starting the local server. After changing templates or project data, run `npm run generate` again; refresh the browser to see changes. CSS and JavaScript edits only need a refresh.

## Build and test

```sh
npm ci
npm run build
npm test
```

The build generates the homepage, all project pages, and the sitemap, copies production files to `dist/`, and verifies local page and asset references. The generated HTML is also checked in, because GitHub Pages publishes directly from the repository root.

Tests cover desktop/mobile page navigation, direct project URLs, legacy link redirects, image viewing and downloads, hero motion controls, reduced-motion behavior, filtering, form validation, project-specific WhatsApp/email messages, and automated WCAG A/AA checks. Tests intercept message handoffs and never send enquiries.

On macOS tests use an installed Google Chrome. Elsewhere, first run `npx playwright install chromium`.

```sh
TEST_URL=https://bpiyush.github.io/rsb/ npm test
```

## Source organization

- `data/projects.js`: project names, descriptions, design features, images, and categories.
- `scripts/generate.mjs`: shared page templates, navigation, enquiry forms, metadata, and sitemap generation.
- `index.html`: generated homepage. **Edit the generator, not this file.**
- `projects/<slug>/index.html`: generated standalone project pages. **Edit data or templates, not these files.**
- `styles.css`: responsive visual design, animations, reduced-motion and print styles.
- `app.js`: typed headline, filters, menu, image viewer, enquiry handoffs, and legacy redirects.
- `assets/projects/`: supplied elevations, optimized to WebP at 720px and 1600px widths.
- `assets/brand/rsb-instagram.jpg`: archived public Instagram logo reference. The site now uses a transparent, typeset RSB wordmark in the shared `brand()` template.
- `assets/fonts/`: self-hosted DM Sans and Instrument Serif, including OFL licenses.
- `scripts/build.mjs`, `scripts/serve.mjs`: dependency-free build and preview.
- `tests/`: functional and accessibility tests.

## Project pages

- `/rsb/projects/swasthi/`
- `/rsb/projects/abhivruddhi/`
- `/rsb/projects/shwet-elite/`
- `/rsb/projects/shreesha-residency/`
- `/rsb/projects/vardhan-square/`
- `/rsb/projects/vinayaka-bliss/`

Each page has its own title, canonical URL, structured metadata, overview, large elevation gallery, full-screen image viewer, downloads, enquiry topic shortcuts, dedicated enquiry form, and related projects. Old homepage links such as `#project-swasthi` redirect to the new page.

## Enquiries

- Phone / WhatsApp: **+91 75881 33334**
- Email: **piyushnbagad11@gmail.com**

Forms require a name, reason, and free-form message. Reply details are optional. The homepage offers an optional project selector; project-page forms always include their own project name. Visitors review and send the prepared message through WhatsApp or their email app. Retry links and copy-message fallbacks are available. Forms never claim a message was sent and do not store information on a server.

GitHub Pages cannot process server-side submissions. Direct delivery without opening WhatsApp/email would need a separate backend or form service. The current flow requires neither. Email requires a configured mail app, or visitors can copy the message into webmail.

To change contact details, update the generator, `app.js`, and test expectations, then rebuild. Phone links, structured data, footer, privacy information, and message recipients must stay consistent.

## Content and provenance

The project collection comes from the supplied `ELEVATIONS/` material. Alternate Swasthi and Abhivruddhi elevations appear in their galleries. The unnamed `IMG-20170423-WA0005.jpg` is excluded because its project identity is unknown.

Descriptions refer to the supplied architectural visualizations, not verified built amenities. Current availability, prices, exact site addresses, configurations, carpet areas, approved specifications, registration information, and completion dates have not been supplied. Pages route visitors to a project-specific enquiry for these details. The prior rough template's unsupported statistics, testimonials, prices, and completion dates are not republished.

The owner-provided [RSB Instagram profile](https://www.instagram.com/rsbbuilders/) identifies the brand as RSB Builders & Developers and describes residential/commercial work in and around Nashik. Its public profile image is retained as a reference; the header and footer use a crisp text wordmark with an inline vector flourish. Instagram links open the public reels page; no feed, third-party tracking, or external image hotlink is embedded. The profile-linked business website could not be reached during this update.

Design research reviewed the public websites of [Lodha](https://www.lodhagroup.com/), [Nandan Buildcon](https://www.nandanbuildcon.com/), [Adani Realty](https://www.adanirealty.com/), and [House of Hiranandani](https://www.houseofhiranandani.com/). The adaptation uses immersive imagery, restrained motion, prominent project discovery, and dedicated project experiences. No competitor images, videos, logos, claims, or copy are used.

## Hero and visual identity

The hero uses the supplied Swasthi elevation, with the portrait Swasthi view on mobile. The temporary Pexels stock footage and poster assets have been removed. A slow image zoom shares one pause control with the typed headline. Both stop for reduced-motion preferences, hidden tabs, or when the hero leaves the viewport.

The transparent wordmark is live text and a simple inline SVG curve, so it adapts to light/dark backgrounds and remains sharp at any display density. It is a web treatment of the RSB name, not a vector conversion of the Instagram logo. The original profile image remains only as a source reference.

The homepage leads with the project collection. Mobile cards use two equal columns; project pages use natural gallery image proportions and an unpinned section menu on small screens. The mobile Call/Enquire bar and all existing enquiry handoffs remain available. Project details are intentionally general for this visual and utility pass, as requested by the owner.

## Publishing

GitHub Pages publishes the **root of `main`**. `.nojekyll` enables direct static serving. Rebuild before committing to keep generated pages in sync:

```sh
npm run build
npm test
git add .
git commit -m "Describe the website update"
git push origin main
```

GitHub publishes after each push. The site has no custom deployment workflow or hosting secrets. `dist/`, dependencies, test output, and environment files are ignored. This is a public repository; do not add private files.

Asset and navigation paths work under `/rsb/`. For a different domain/path, update `origin` in the generator, `robots.txt`, the 404 home link, and test URLs, then regenerate all pages.

## Motion, accessibility, and privacy

The hero headline cycles through three taglines with a typing and backspacing animation, while the Rupesh S Bagad signature stays fixed beneath it. One circular pause control manages the text and background motion, pauses outside the viewport and in hidden tabs, and displays the original tagline for reduced-motion preferences. Edit the `phrases` array in `app.js` to change the rotation; keep the initial HTML heading in the generator consistent.

Forms have explicit labels, dialogs have native focus trapping and Escape support, galleries support arrow keys, and closed dialogs return focus. A mobile contact bar links directly to the quick enquiry form. Automated accessibility checks supplement visual and keyboard review; they do not replace a complete human audit.

Fonts, logo, and project images are hosted locally. There are no analytics scripts, advertising cookies, embedded social feeds, or stored enquiry data. The privacy dialog explains the external WhatsApp/email handoff and GitHub hosting.
