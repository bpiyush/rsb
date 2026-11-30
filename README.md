# RSB Construction

A responsive, lightweight website for **Rupesh S Bagad**, using the supplied RSB project elevations.

**Website:** https://bpiyush.github.io/rsb/  
**Repository:** https://github.com/bpiyush/rsb

## Local development

The website uses plain HTML, CSS, and JavaScript. It has **no runtime dependencies** and needs no API keys.

```sh
npm run dev
```

Open http://127.0.0.1:4173/rsb/. Node.js 22 or newer is recommended. The preview serves both `/` and `/rsb/` so the GitHub Pages path can be checked locally.

## Build and verify

```sh
npm ci
npm run build
npm test
```

`npm run build` creates a standalone `dist/` directory and verifies the HTML's local asset references. The source itself is also directly deployable. Browser tests cover desktop and mobile layout, local assets, filters, galleries, downloads, deep links, keyboard controls, enquiry validation and message encoding, navigation, and automated WCAG A/AA checks. The tests use installed Google Chrome on macOS; elsewhere run `npx playwright install chromium` first.

To check the deployed site:

```sh
TEST_URL=https://bpiyush.github.io/rsb/ npm test
```

Tests intercept enquiry handoffs; they do not send real WhatsApp messages or emails.

## Project structure

- `index.html` — page content, project cards, enquiry form, structured metadata, dialogs.
- `styles.css` — responsive design, local fonts, reduced-motion and print styles.
- `app.js` — project details and galleries, filtering, navigation, and enquiry handoffs.
- `assets/projects/` — optimized WebP elevations in two resolutions.
- `assets/fonts/` — locally hosted DM Sans and Instrument Serif, with OFL licenses.
- `scripts/` — dependency-free preview and build scripts.
- `tests/` — functional and accessibility tests.
- `404.html`, `sitemap.xml`, `robots.txt`, `.nojekyll` — static hosting support.

## Enquiries

Configured contacts:

- Phone / WhatsApp: **+91 75881 33334**
- Email: **piyushnbagad11@gmail.com**

Visitors select a reason and write a free-form message. Name is required; reply details and project are optional. “Continue on WhatsApp” and “Use email instead” open a prefilled message for the visitor to review and send. A visible retry link and copy-message fallback are provided. The site never claims a message has been sent and does not store enquiry data.

GitHub Pages is static hosting. Direct server-side form submission would require a separate form service or backend; neither is needed for the current WhatsApp/email flow. Email requires a configured email app, or the visitor can copy the prepared message into webmail. WhatsApp requires a usable WhatsApp account/app or web session.

To update the contact details, edit their occurrences in `index.html`, `app.js`, and the tests. Update the structured data and privacy text as well.

## Content notes

The named project collection uses the supplied elevations: Swasthi, Abhivruddhi, Shwet Elite, Shreesha Residency, Vardhan Square, and Vinayaka Bliss. The two alternate elevations are available in their galleries. The unnamed `IMG-20170423-WA0005.jpg` has been left out because its project identity is unknown.

Project descriptions and residential/commercial groupings describe the supplied visual material. Current project status, exact addresses, pricing, specifications, approvals, and availability have not been verified and are not asserted. The old template's sample phone number, stock portraits, testimonials, counts, pricing, and completion dates were not reused. Only Nashik is displayed as the business location until a full office address is confirmed.

The project images are architectural visualizations, labeled as such. “Download elevation” downloads the selected supplied rendering; no unavailable PDF brochures are advertised.

## Deployment

GitHub Pages is configured to publish the **root of the `main` branch**. A `.nojekyll` file lets GitHub serve the website directly. Updating the public site is:

```sh
npm run build
npm test
git add .
git commit -m "Describe the website update"
git push origin main
```

GitHub rebuilds the Pages deployment after the push. There is no custom deployment workflow, server, paid hosting, or secret to configure. Keep private files out of this public repository. `dist/`, dependencies, test output, and environment files are ignored.

All asset references are relative for compatibility with `/rsb/`. If moving to a different domain/path, update the canonical URL, Open Graph metadata, structured data, sitemap, robots file, and 404 home link.

## Privacy and accessibility

Fonts and images are self-hosted. There are no tracking scripts, advertising integrations, embedded maps, or cookie storage. The privacy dialog explains the WhatsApp/email handoff and GitHub hosting.

Navigation, forms, and dialogs include accessible labels, visible focus states, native keyboard behavior, and reduced-motion support. Galleries support arrow keys and Escape; closing a dialog restores focus. Automated accessibility checks supplement visual and keyboard testing; they are not a substitute for a full human accessibility audit.
