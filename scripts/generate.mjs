import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { projects } from "../data/projects.js";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const origin = "https://bpiyush.github.io/rsb/";
const instagram = "https://www.instagram.com/rsbbuilders/reels/";
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const icon = (name) =>
  ({
    instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 3 4 1 1 5-3 1c2 4 3 5 7 7l1-3 5 1 1 4c-1 5-8 1-12-3S1 4 5 3Z"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8.5 8.5 0 0 1-12.8 7.3L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5Z"/><path d="M8 7c-2 3 3 8 6 7l1-2-2-1-1 1-2-2 1-1-1-2Z"/></svg>',
    expand:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg>',
  })[name];
const imageHeights = {
  swasthi: 901,
  "swasthi-side": 2134,
  abhivruddhi: 824,
  "abhivruddhi-side": 977,
  "shwet-elite": 1600,
  "shreesha-residency": 1568,
  "vardhan-square": 1801,
  "vinayaka-bliss": 2134,
};
const image = (
  file,
  base,
  alt,
  {
    eager = false,
    deferred = false,
    cls = "",
    sizes = "(max-width: 680px) calc(100vw - 40px), 45vw",
  } = {},
) =>
  `<img class="${cls}" ${deferred ? "data-src" : "src"}="${base}assets/projects/${file}.webp" ${deferred ? "data-srcset" : "srcset"}="${base}assets/projects/${file}-small.webp 720w, ${base}assets/projects/${file}.webp 1600w" sizes="${sizes}" alt="${escape(alt)}" width="1600" height="${imageHeights[file]}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
function head(base, project) {
  const title = project
    ? `${project.name} | RSB Builders & Developers, Nashik`
    : "RSB Builders & Developers | Rupesh S Bagad · Nashik";
  const description = project
    ? `${project.name} — ${project.tagline} Explore the architectural gallery and enquire directly with RSB Builders & Developers in Nashik.`
    : "Thoughtfully designed residential and commercial spaces in Nashik by Rupesh S Bagad. Explore RSB projects, view architectural galleries, and plan your next chapter.";
  const url = project ? `${origin}projects/${project.id}/` : origin;
  const schema = project
    ? {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: project.name,
        description,
        url,
        image: `${origin}assets/projects/${project.images[0].file}.webp`,
        isPartOf: {
          "@type": "WebSite",
          name: "RSB Builders & Developers",
          url: origin,
        },
      }
    : {
        "@context": "https://schema.org",
        "@type": "GeneralContractor",
        name: "RSB Builders & Developers",
        founder: { "@type": "Person", name: "Rupesh S Bagad" },
        url: origin,
        telephone: "+917588133334",
        email: "piyushnbagad11@gmail.com",
        areaServed: { "@type": "City", name: "Nashik" },
        sameAs: [instagram],
        logo: `${origin}assets/brand/rsb-instagram.jpg`,
      };
  return `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#123a3d"><title>${escape(title)}</title><meta name="description" content="${escape(description)}"><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}assets/projects/${project?.images[0].file || "swasthi"}.webp"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml"><link rel="preload" href="${base}assets/fonts/instrument-serif-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="${base}assets/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${base}styles.css"><script type="module" src="${base}app.js"></script><script type="application/ld+json">${JSON.stringify(schema)}</script></head>`;
}
function brand(base) {
  return `<a class="brand" href="${base}" aria-label="RSB Builders and Developers home"><img src="${base}assets/brand/rsb-instagram.jpg" width="150" height="150" alt="RSB — Rupesh S Bagad, Builders and Developers"></a>`;
}
function header(base, project) {
  return `<a class="skip-link" href="#main">Skip to content</a><header class="site-header"><div class="wrap header-inner">${brand(base)}<button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Open navigation"><span></span><span></span></button><nav id="main-nav" aria-label="Main navigation"><a href="${base}#projects">Our projects</a><a href="${base}#about">Our story</a><a href="${base}#services">Our expertise</a><a class="nav-instagram" href="${instagram}" target="_blank" rel="noopener noreferrer" aria-label="RSB on Instagram">${icon("instagram")}</a><a class="button button-outline nav-enquire" href="#contact">Enquire now</a></nav></div></header>`;
}
function footer(base) {
  return `<footer class="site-footer"><div class="wrap"><div class="footer-main">${brand(base)}<p>Spaces for life.<br>Built with purpose.</p><nav aria-label="Footer navigation"><a href="${base}#projects">Our projects</a><a href="${base}#about">Our story</a><a href="${instagram}" target="_blank" rel="noopener noreferrer">Instagram</a></nav><div class="footer-contact"><a href="tel:+917588133334">+91 75881 33334</a><a href="mailto:piyushnbagad11@gmail.com">piyushnbagad11@gmail.com</a><span>Nashik, Maharashtra</span></div></div><div class="footer-bottom"><span>© <span id="year">2026</span> RSB Builders & Developers · Rupesh S Bagad</span><div><button class="privacy-open">Privacy</button><a href="#top">Back to top</a></div></div></div></footer><div class="mobile-contact"><a href="tel:+917588133334">${icon("phone")}Call us</a><a href="#enquiry-form">${icon("whatsapp")}Enquire now</a></div><dialog id="privacy-dialog" class="privacy-dialog" aria-labelledby="privacy-heading"><div class="dialog-topbar"><button class="dialog-close" aria-label="Close privacy information">×</button></div><p class="eyebrow">YOUR INFORMATION</p><h2 id="privacy-heading">Privacy, simply.</h2><p>This website does not use analytics, advertising cookies, or a database to store enquiries. Images, video, and fonts are hosted with the site.</p><p>The enquiry form prepares a message on your device. It opens WhatsApp or your email app so you can review and send it. We receive your enquiry only when you send it. Those services apply their own privacy policies.</p><p>Instagram links open our public profile in a new tab. No Instagram feed or tracking script is embedded here.</p><p>GitHub Pages hosts this website and may process technical request information under <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">GitHub’s privacy statement</a>.</p><p>For questions, email <a href="mailto:piyushnbagad11@gmail.com">piyushnbagad11@gmail.com</a>.</p></dialog><noscript><p class="noscript-message">Call <a href="tel:+917588133334">+91 75881 33334</a> or <a href="mailto:piyushnbagad11@gmail.com">email us</a> to enquire. Enable JavaScript for the enquiry form and image viewer.</p></noscript>`;
}
function form(project) {
  return `<form class="enquiry-form" id="enquiry-form" ${project ? `data-project-name="${escape(project.name)}"` : ""}><p class="eyebrow">${project ? "YOUR PROJECT ENQUIRY" : "LET’S START A CONVERSATION"}</p><h3>${project ? `Interested in ${escape(project.name)}?` : "Tell us what’s on your mind."}</h3><p class="form-intro">${project ? "Ask about plans, availability, or a visit." : "A few details are all we need to get started."}</p><div class="form-row"><div class="field"><label for="name">Your name <span aria-hidden="true">*</span></label><input id="name" name="name" autocomplete="name" placeholder="Full name" required maxlength="100"></div><div class="field"><label for="reply">Email or phone <span class="optional">(optional)</span></label><input id="reply" name="reply" placeholder="How to reach you" maxlength="150"></div></div><div class="field"><label for="reason">I’m interested in <span aria-hidden="true">*</span></label><select id="reason" name="reason" required><option value="" disabled selected>Select a reason</option>${(project ? ["Arrange a site visit", "Plans and specifications", "Pricing and availability", "General enquiry"] : ["Finding a home", "Commercial property", "Construction or turnkey project", "Property guidance, sale or lease", "Arrange a site visit", "General enquiry"]).map((reason) => `<option>${reason}</option>`).join("")}</select></div>${project ? `<div class="enquiry-project"><span>Enquiring about</span><strong>${escape(project.name)}</strong><input type="hidden" id="project" name="project" value="${escape(project.name)}"></div>` : `<div class="field"><label for="project">Project <span class="optional">(optional)</span></label><select id="project" name="project"><option value="">No specific project yet</option>${projects.map((p) => `<option>${escape(p.name)}</option>`).join("")}</select></div>`}<div class="field"><label for="message">Your message <span aria-hidden="true">*</span></label><textarea id="message" name="message" rows="3" required minlength="10" maxlength="2000" aria-describedby="message-hint" placeholder="Share your requirements or a good time to connect…"></textarea><span id="message-hint" class="field-hint">At least 10 characters.</span></div><div class="form-actions"><button class="button" type="submit" name="channel" value="whatsapp">${icon("whatsapp")}Continue on WhatsApp</button><button class="text-link" type="submit" name="channel" value="email">Use email instead</button></div><p class="form-note">Your message opens in WhatsApp or email, ready for you to send.</p><div class="form-feedback" id="form-feedback" role="status" hidden><p id="feedback-message"></p><div><a class="text-link" id="message-link" target="_blank" rel="noopener noreferrer">Open message</a><button class="text-link" id="copy-message" type="button">Copy message</button></div></div></form>`;
}
function contact(project) {
  return `<section id="contact" class="contact section"><div class="wrap contact-layout"><div class="contact-intro" data-reveal><p class="eyebrow">${project ? "TAKE A CLOSER LOOK" : "YOUR NEXT CHAPTER STARTS HERE"}</p><h2>${project ? `Make time<br>for <em>${escape(project.name)}.</em>` : "Let’s make<br>something <em>great.</em>"}</h2><p>${project ? "Have a question about this project? Get in touch for current details or to arrange a visit." : "A home, a workspace, a new beginning.<br>Tell us what you have in mind."}</p><div class="contact-details"><a class="contact-phone" href="tel:+917588133334">+91 75881 33334</a><a href="mailto:piyushnbagad11@gmail.com">piyushnbagad11@gmail.com</a><span>Nashik, Maharashtra</span></div></div>${form(project)}</div></section>`;
}
function card(project, base, compact = false) {
  return `<article class="project-card ${compact ? "compact" : ""}" data-category="${project.type.toLowerCase()}" data-reveal><a class="project-link" href="${base}projects/${project.id}/"><div class="project-image">${image(project.images[0].file, base, project.images[0].alt, { sizes: "(max-width:680px) calc(100vw - 40px), (max-width:1000px) 45vw, 30vw" })}<span class="project-category">${project.type}</span><span class="project-view">Explore project</span></div><div class="project-caption"><div><h3>${escape(project.name)}</h3><p>${escape(project.tagline)}</p></div><span class="project-plus" aria-hidden="true">+</span></div></a></article>`;
}
function home() {
  const base = "./";
  return `${head(base)}<body id="top" class="home-page">${header(base)}<main id="main"><section class="hero" aria-label="RSB Builders and Developers"><picture class="hero-poster"><source media="(max-width:680px)" srcset="${base}assets/video/architecture-poster-small.webp"><img src="${base}assets/video/architecture-poster.webp" width="1600" height="900" alt="" fetchpriority="high"></picture><video id="hero-film" class="hero-film" muted loop playsinline preload="none" data-src="${base}assets/video/architecture-film.mp4" data-mobile-src="${base}assets/video/architecture-film-small.mp4" aria-hidden="true" tabindex="-1"></video><div class="hero-shade"></div><div class="wrap hero-content"><p class="eyebrow">RSB BUILDERS & DEVELOPERS · NASHIK</p><h1 class="hero-headline"><span class="sr-only">Spaces for your next chapter.</span><span class="typed-headline" aria-hidden="true"><span class="typed-line" id="tagline-first">Spaces for your</span><em class="typed-line" id="tagline-second">next chapter.</em></span></h1><div class="hero-signature"><p class="hero-signature-name">Rupesh S Bagad</p><p class="hero-signature-role">Builders &amp; Developers</p></div><a class="button button-gold" href="#projects">Explore our projects</a></div><div class="wrap hero-bottom"><p class="film-caption">A new perspective on everyday living.</p><div class="hero-controls"><button id="tagline-toggle" class="tagline-toggle" aria-label="Pause text animation" hidden>Pause text</button><button id="film-toggle" aria-label="Play background film"><span aria-hidden="true">▷</span></button><a href="#projects" class="hero-scroll">Explore the collection</a></div></div></section>
 <section class="discovery-bar"><div class="wrap discovery-inner"><p>A place to live.<br><em>A place to thrive.</em></p><div class="discovery-links"><a href="#projects" data-filter-link="residential">Residential spaces</a><a href="#projects" data-filter-link="commercial">Commercial spaces</a><a href="#services">Build with us</a></div><span class="discovery-location">ROOTED IN NASHIK</span></div></section>
 <section id="about" class="story section wrap"><div class="story-visual" data-reveal>${image("swasthi-side", base, "Architectural detail of the layered Swasthi balconies")}<span class="image-caption">SWASTHI · THE RSB COLLECTION</span><div class="story-seal">RSB<span>BUILT AROUND YOU</span></div></div><div class="story-copy" data-reveal><p class="eyebrow">RUPESH S BAGAD · BUILDERS & DEVELOPERS</p><h2>Built on trust.<br>Designed for <em>life.</em></h2><p>A home is more than an address. A workspace is more than four walls. They are where we begin, belong, and become.</p><p>At RSB, we bring a personal commitment to residential and commercial spaces in and around Nashik. From finding your next home to bringing a construction project to life, our work starts with understanding what matters to you.</p><div class="story-signature"><strong>Rupesh S Bagad</strong><span>Founder, RSB Builders & Developers</span></div><a class="text-link" href="#contact">Meet your next possibility</a></div></section>
 <section id="projects" class="projects section"><div class="wrap"><div class="section-heading" data-reveal><div><p class="eyebrow">SPACES WITH AN INDIVIDUAL IDENTITY</p><h2>Find your place<br>in <em>our story.</em></h2></div><p>Explore the RSB collection.<br>Every project has a story of its own.</p></div><div class="project-toolbar"><div class="filters" role="group" aria-label="Filter projects"><button class="filter active" data-filter="all" aria-pressed="true">All projects</button><button class="filter" data-filter="residential" aria-pressed="false">Residential</button><button class="filter" data-filter="commercial" aria-pressed="false">Commercial</button></div><span class="project-count" role="status">6 projects</span></div><div class="project-grid">${projects.map((p) => card(p, base)).join("")}</div></div></section>
 <section class="belief"><div class="belief-image">${image("abhivruddhi-side", base, "Wide architectural view of Abhivruddhi commercial spaces", { sizes: "100vw" })}</div><div class="belief-overlay"></div><div class="wrap belief-content" data-reveal><p class="eyebrow">OUR PHILOSOPHY</p><h2>Good spaces.<br>Better <em>possibilities.</em></h2><p>Thoughtful design. Open conversations.<br>A commitment that stays personal.</p><a href="#contact" class="button button-outline">Let’s talk about your vision</a></div></section>
 <section id="services" class="services section wrap"><div class="services-intro" data-reveal><p class="eyebrow">EXPERTISE THAT WORKS FOR YOU</p><h2>From an idea<br>to an <em>address.</em></h2><p>One conversation can open up a world of possibilities. Let’s find the right way forward.</p></div><div class="service-list" data-reveal><details open><summary>Residential & commercial<span class="toggle-symbol" aria-hidden="true"></span></summary><div><p>Find a space that fits your life or your business. Explore our collection of residential and commercial projects and talk to us about your requirements.</p><a class="text-link" href="#projects">Explore our projects</a></div></details><details><summary>Turnkey & construction<span class="toggle-symbol" aria-hidden="true"></span></summary><div><p>Bring your vision to the ground. We undertake turnkey and commissioned construction projects, with a conversation around scope, priorities, and the work ahead.</p><a class="text-link" href="#contact" data-reason="Construction or turnkey project">Discuss a construction project</a></div></details><details><summary>Real estate guidance<span class="toggle-symbol" aria-hidden="true"></span></summary><div><p>Make your next property decision with a clearer picture. Talk to us about buying, selling, investment requirements, leasing, or renting in Nashik.</p><a class="text-link" href="#contact" data-reason="Property guidance, sale or lease">Discuss your requirements</a></div></details></div></section>
 <section class="social-section"><div class="wrap social-inner"><div data-reveal><p class="eyebrow">BEYOND THE BLUEPRINT</p><h2>The story<br><em>continues.</em></h2><p>Follow RSB for project updates, new perspectives,<br>and a closer look at what we’re building.</p><a class="button button-gold" href="${instagram}" target="_blank" rel="noopener noreferrer">${icon("instagram")}Follow @rsbbuilders</a></div><a class="social-visual" href="${instagram}" target="_blank" rel="noopener noreferrer" ><div class="social-photo">${image("vinayaka-bliss", base, "Vinayaka Bliss architectural visualization")}</div><div class="social-card">${icon("instagram")}<span>@rsbbuilders</span><span>Follow the journey</span></div></a></div></section>
 ${contact()}<section class="faq section wrap"><div data-reveal><p class="eyebrow">A LITTLE MORE CLARITY</p><h2>Before we <em>begin.</em></h2></div><div class="faq-list"><details><summary>How can I arrange a site visit?<span class="toggle-symbol" aria-hidden="true"></span></summary><p>Open a project page and choose “Arrange a site visit” in its quick enquiry form. Share a preferred day and send your message via WhatsApp or email so we can coordinate with you.</p></details><details><summary>Where can I find prices and floor plans?<span class="toggle-symbol" aria-hidden="true"></span></summary><p>Each project page has a dedicated enquiry form. Ask us for current pricing, availability, approved plans, and specifications relevant to your requirements.</p></details></div></section></main>${footer(base)}</body></html>`;
}
function projectPage(p) {
  const base = "../../";
  const related = projects
    .filter((other) => other.id !== p.id)
    .sort((a, b) => Number(b.type === p.type) - Number(a.type === p.type))
    .slice(0, 2);
  return `${head(base, p)}<body id="top" class="project-page" data-project-id="${p.id}">${header(base, p)}<main id="main"><section class="project-hero"><picture>${p.id === "swasthi" ? `<source media="(max-width:680px)" srcset="${base}assets/projects/swasthi-side-small.webp">` : ""}${image(p.images[0].file, base, p.images[0].alt, { eager: true, cls: "project-hero-image", sizes: "100vw" })}</picture><div class="project-hero-shade"></div><div class="wrap project-hero-content"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${base}">Home</a><span>/</span><a href="${base}#projects">Our projects</a><span>/</span><span aria-current="page">${p.name}</span></nav><p class="eyebrow">${p.type.toUpperCase()} · THE RSB COLLECTION</p><h1>${p.name}</h1><p>${p.tagline}</p><div class="project-hero-actions"><a class="button button-gold" href="#contact">Enquire about ${p.name}</a><a class="button button-outline" href="#gallery">Explore the gallery</a></div></div></section><nav class="project-subnav" aria-label="Project sections"><div class="wrap"><strong>${p.name}</strong><div><a href="#overview">Overview</a><a href="#gallery">Gallery</a><a href="#details">Project information</a><a href="#contact">Enquire</a></div><a href="tel:+917588133334" class="subnav-call">${icon("phone")}Call us</a></div></nav>
 <section id="overview" class="project-overview section wrap"><div data-reveal><p class="eyebrow">INTRODUCING ${p.name.toUpperCase()}</p><h2>${p.headline}</h2></div><div class="overview-copy" data-reveal><p>${p.intro}</p><dl class="project-facts"><div><dt>Project collection</dt><dd>${p.type}</dd></div><div><dt>Developer</dt><dd>Rupesh S Bagad</dd></div><div><dt>Enquiries</dt><dd>Direct with the RSB team</dd></div></dl></div></section>
 <section id="gallery" class="project-gallery section"><div class="wrap"><div class="section-heading"><div><p class="eyebrow">THE BIGGER PICTURE</p><h2>See it from<br><em>every perspective.</em></h2></div><p>Take a closer look at ${p.name}.<br>Select an image to view it in full.</p></div><div class="elevation-gallery ${p.images.length === 1 ? "single-image" : ""}">${p.images.map((img, i) => `<figure data-reveal><button class="gallery-open" data-image="${base}assets/projects/${img.file}.webp" data-alt="${escape(img.alt)}" aria-label="View full image: ${escape(img.alt)}">${image(img.file, base, img.alt, { sizes: "(max-width:680px) calc(100vw - 40px), 85vw" })}<span class="image-expand">${icon("expand")}View full image</span></button><figcaption><span>${i === 0 ? "Primary elevation" : "Alternate perspective"}</span><a href="${base}assets/projects/${img.file}.webp" download="RSB-${img.file}-elevation.webp" class="text-link">Download elevation</a></figcaption></figure>`).join("")}</div></div></section>
 <section class="project-design section wrap"><div class="section-heading" data-reveal><div><p class="eyebrow">THE DESIGN LANGUAGE</p><h2>Character in<br><em>the details.</em></h2></div><p>Distinctive lines. Thoughtful proportions.<br>Details that give each space its identity.</p></div><div class="design-features">${p.features.map(([title, body]) => `<article data-reveal><span class="feature-rule" aria-hidden="true"></span><h3>${title}</h3><p>${body}</p></article>`).join("")}</div></section>
 <section id="details" class="project-details section"><div class="wrap details-layout"><div data-reveal><p class="eyebrow">MAKE AN INFORMED NEXT STEP</p><h2>The details<br>that <em>matter.</em></h2><p>Every requirement is different. Speak with us for the current information you need about ${p.name}.</p><a class="text-link" href="#contact" data-reason="Plans and specifications">Request project details</a><br><button class="text-link share-project">Copy project link</button><p class="share-feedback" role="status"></p></div><div class="detail-rows"><details open><summary>Plans & specifications<span class="toggle-symbol" aria-hidden="true"></span></summary><p>Ask for approved plans, ${p.type === "Residential" ? "home configurations and carpet areas" : "space configurations and areas"}, finishes, and a complete specification list.</p></details><details><summary>Current pricing & availability<span class="toggle-symbol" aria-hidden="true"></span></summary><p>Contact the RSB team for current availability and pricing. We’ll help you understand the options relevant to your requirements.</p></details><details><summary>Location & site visits<span class="toggle-symbol" aria-hidden="true"></span></summary><p>Request the exact site address, directions, and a suitable time to visit. Our team will coordinate the details with you.</p></details><details><summary>Status & project documentation<span class="toggle-symbol" aria-hidden="true"></span></summary><p>Ask us for the current construction or completion status, applicable registration details, and project documentation with your enquiry.</p></details></div></div></section>
 ${contact(p)}<section class="related section wrap"><div class="section-heading"><div><p class="eyebrow">MORE FROM RSB</p><h2>Keep <em>exploring.</em></h2></div><a href="${base}#projects" class="text-link">View the full collection</a></div><div class="related-grid">${related.map((other) => card(other, base, true)).join("")}</div></section></main>${footer(base)}<dialog id="image-dialog" class="image-dialog" aria-label="${p.name} full image gallery"><div class="image-viewer-toolbar"><span id="image-title"></span><button class="dialog-close" aria-label="Close image viewer">×</button></div><div class="image-viewer-stage"><img id="viewer-image" alt=""></div><div class="image-viewer-controls"><button id="viewer-prev" aria-label="Previous image">‹</button><span id="viewer-count" aria-live="polite"></span><button id="viewer-next" aria-label="Next image">›</button><a class="text-link" id="viewer-download" download>Download elevation</a></div></dialog></body></html>`;
}
await writeFile(path.join(root, "index.html"), home());
for (const p of projects) {
  const dir = path.join(root, "projects", p.id);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), projectPage(p));
}
await writeFile(
  path.join(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[origin, ...projects.map((p) => `${origin}projects/${p.id}/`)].map((url) => `<url><loc>${url}</loc></url>`).join("")}</urlset>`,
);
console.log("Generated home and six standalone project pages.");
