const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [
  ...scope.querySelectorAll(selector),
];
const siteBase = new URL(".", import.meta.url);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const header = $(".site-header");
const nav = $("#main-nav");
const menuToggle = $(".menu-toggle");

// Preserve links shared before projects received their own pages.
if (document.body.classList.contains("home-page")) {
  const legacyId = location.hash.replace("#project-", "");
  const known = [
    "swasthi",
    "abhivruddhi",
    "shwet-elite",
    "shreesha-residency",
    "vardhan-square",
    "vinayaka-bliss",
  ];
  if (location.hash.startsWith("#project-") && known.includes(legacyId)) {
    location.replace(new URL(`projects/${legacyId}/`, siteBase));
  }
}
$("#year").textContent = new Date().getFullYear();
function closeMenu(focus = false) {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  nav.classList.remove("is-open");
  header.classList.remove("menu-open");
  if (focus) menuToggle.focus();
}
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
  nav.classList.toggle("is-open", open);
  header.classList.toggle("menu-open", open);
});
$$("a", nav).forEach((a) => a.addEventListener("click", () => closeMenu()));
document.addEventListener("click", (e) => {
  if (!e.target.closest(".site-header")) closeMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true")
    closeMenu(true);
});
matchMedia("(min-width:681px)").addEventListener("change", (e) => {
  if (e.matches) closeMenu();
});
const updateHeader = () => header.classList.toggle("is-scrolled", scrollY > 35);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// Native scrolling remains available without JavaScript. Motion is decorative only.
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -25px 0px" },
  );
  $$("[data-reveal]").forEach((el) => {
    el.classList.add("reveal-ready");
    revealObserver.observe(el);
  });
  reducedMotion.addEventListener("change", (e) => {
    if (e.matches) {
      $$("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
      revealObserver.disconnect();
    }
  });
}

const hero = $(".hero");
if (hero) {
  const film = $("#hero-film");
  const toggle = $("#film-toggle");
  let manualPause =
    reducedMotion.matches || Boolean(navigator.connection?.saveData);
  let inView = true;
  let ready = false;
  function updateControl() {
    toggle.setAttribute(
      "aria-label",
      film.paused ? "Play background film" : "Pause background film",
    );
    toggle.firstElementChild.textContent = film.paused ? "▷" : "Ⅱ";
  }
  async function syncPlayback() {
    if (!ready || manualPause || !inView || document.hidden) {
      film.pause();
      return;
    }
    if (!film.hasAttribute("src")) {
      film.src = matchMedia("(max-width:680px)").matches
        ? film.dataset.mobileSrc
        : film.dataset.src;
      film.muted = true;
    }
    try {
      await film.play();
    } catch {
      /* The poster and play control remain available. */
    }
    updateControl();
  }
  toggle.addEventListener("click", () => {
    manualPause = !film.paused;
    ready = true;
    syncPlayback();
  });
  film.addEventListener("playing", () => {
    hero.classList.add("film-ready");
    updateControl();
  });
  film.addEventListener("pause", updateControl);
  film.addEventListener("error", () => {
    hero.classList.remove("film-ready");
    updateControl();
  });
  document.addEventListener("visibilitychange", syncPlayback);
  reducedMotion.addEventListener("change", (event) => {
    manualPause = event.matches || Boolean(navigator.connection?.saveData);
    syncPlayback();
  });
  if ("IntersectionObserver" in window)
    new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.1 },
    ).observe(hero);
  // Prioritize the immediate still image before downloading the muted film.
  $(".hero-poster img")
    .decode()
    .catch(() => {})
    .finally(() => {
      ready = true;
      syncPlayback();
    });
}

// Keep a stable heading for assistive technology; only the visual copy changes.
const typedHeadline = $(".typed-headline");
if (typedHeadline) {
  const first = $("#tagline-first");
  const second = $("#tagline-second");
  const toggle = $("#tagline-toggle");
  const phrases = [
    ["Spaces for your", "next chapter."],
    ["A home for your", "new beginning."],
    ["Room for your", "next ambition."],
  ];
  let phrase = 0,
    count = phrases[0].join("").length;
  let phase = "hold",
    timer,
    paused = false,
    visible = true;
  function render() {
    const [lineOne, lineTwo] = phrases[phrase];
    first.textContent = lineOne.slice(0, count);
    second.textContent = lineTwo.slice(0, Math.max(0, count - lineOne.length));
  }
  function schedule(delay) {
    clearTimeout(timer);
    if (!paused && !reducedMotion.matches && visible && !document.hidden)
      timer = setTimeout(tick, delay);
  }
  function tick() {
    if (phase === "hold") phase = "erase";
    if (phase === "erase") {
      count--;
      render();
      if (count === 0) {
        phrase = (phrase + 1) % phrases.length;
        phase = "type";
        schedule(300);
      } else schedule(40);
    } else {
      count++;
      render();
      if (count === phrases[phrase].join("").length) {
        phase = "hold";
        schedule(3200);
      } else schedule(80);
    }
  }
  function sync() {
    clearTimeout(timer);
    toggle.hidden = reducedMotion.matches;
    if (reducedMotion.matches) {
      phrase = 0;
      count = phrases[0].join("").length;
      phase = "hold";
      render();
    }
    toggle.textContent = paused ? "Play text" : "Pause text";
    toggle.setAttribute(
      "aria-label",
      paused ? "Play text animation" : "Pause text animation",
    );
    schedule(phase === "hold" ? 3200 : 80);
  }
  toggle.addEventListener("click", () => {
    paused = !paused;
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  reducedMotion.addEventListener("change", sync);
  if ("IntersectionObserver" in window)
    new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.1 },
    ).observe(hero);
  sync();
}

function filterProjects(category) {
  $$(".filter").forEach((button) => {
    const active = button.dataset.filter === category;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  let count = 0;
  $$(".project-grid .project-card").forEach((card) => {
    card.hidden = category !== "all" && category !== card.dataset.category;
    if (!card.hidden) {
      count++;
      card.classList.add("is-visible");
    }
  });
  if ($(".project-count"))
    $(".project-count").textContent =
      `${count} ${category === "all" ? "" : `${category} `}projects`;
}
$$(".filter").forEach((button) =>
  button.addEventListener("click", () => filterProjects(button.dataset.filter)),
);
$$("[data-filter-link]").forEach((link) =>
  link.addEventListener("click", () => filterProjects(link.dataset.filterLink)),
);

function syncDialogs() {
  document.body.classList.toggle("modal-open", Boolean($("dialog[open]")));
}
$$("dialog").forEach((dialog) => {
  $(".dialog-close", dialog).addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", syncDialogs);
  dialog.addEventListener("click", (e) => {
    const rect = dialog.getBoundingClientRect();
    if (
      e.target === dialog &&
      (e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom)
    )
      dialog.close();
  });
});
$(".privacy-open").addEventListener("click", () => {
  $("#privacy-dialog").showModal();
  syncDialogs();
});
const imageDialog = $("#image-dialog");
if (imageDialog) {
  const images = $$(".gallery-open");
  let imageIndex = 0;
  function renderImage() {
    const button = images[imageIndex];
    $("#viewer-image").src = button.dataset.image;
    $("#viewer-image").alt = button.dataset.alt;
    $("#image-title").textContent = button.dataset.alt;
    $("#viewer-count").textContent = `${imageIndex + 1} / ${images.length}`;
    $("#viewer-prev").disabled = images.length < 2;
    $("#viewer-next").disabled = images.length < 2;
    $("#viewer-download").href = button.dataset.image;
    $("#viewer-download").download =
      `RSB-${button.dataset.image.split("/").pop()}`;
  }
  function step(delta) {
    imageIndex = (imageIndex + delta + images.length) % images.length;
    renderImage();
  }
  images.forEach((button, i) =>
    button.addEventListener("click", () => {
      imageIndex = i;
      renderImage();
      imageDialog.showModal();
      syncDialogs();
    }),
  );
  $("#viewer-prev").addEventListener("click", () => step(-1));
  $("#viewer-next").addEventListener("click", () => step(1));
  imageDialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      step(e.key === "ArrowLeft" ? -1 : 1);
    }
  });
}

// Each page keeps its own enquiry state and project association.
const form = $("#enquiry-form");
let preparedMessage = "";
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
$$("[data-reason]").forEach((link) =>
  link.addEventListener("click", () => {
    $("#reason").value = link.dataset.reason;
  }),
);
for (const input of [$("#name"), $("#message")])
  input.addEventListener("input", () => input.setCustomValidity(""));
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#name").value.trim(),
    message = $("#message").value.trim();
  if (!name) {
    $("#name").setCustomValidity("Please enter your name.");
    form.reportValidity();
    return;
  }
  if (message.length < 10) {
    $("#message").setCustomValidity(
      "Please enter a message of at least 10 characters.",
    );
    form.reportValidity();
    return;
  }
  const reason = $("#reason").value;
  const project = form.dataset.projectName || $("#project").value;
  const reply = $("#reply").value.trim();
  preparedMessage = [
    "Hello RSB Builders & Developers,",
    "",
    `My name is ${name}.`,
    `Reason: ${reason}`,
    ...(project ? [`Project: ${project}`] : []),
    ...(reply ? [`Contact: ${reply}`] : []),
    "",
    message,
  ].join("\n");
  const email = e.submitter?.value === "email";
  const url = email
    ? `mailto:piyushnbagad11@gmail.com?subject=${encodeURIComponent(`RSB enquiry: ${project || reason}`)}&body=${encodeURIComponent(preparedMessage)}`
    : `https://wa.me/917588133334?text=${encodeURIComponent(preparedMessage)}`;
  $("#message-link").href = url;
  $("#message-link").textContent = email
    ? "Open email draft"
    : "Open WhatsApp message";
  $("#feedback-message").textContent = email
    ? "Your email draft is ready. Review and send it in your email app. If no app opens, copy the message and email it to piyushnbagad11@gmail.com."
    : "Your message is ready. Review and send it in WhatsApp. If a new window did not open, use the link below.";
  $("#feedback-message").style.whiteSpace = "";
  $("#copy-message").textContent = "Copy message";
  $("#form-feedback").hidden = false;
  window.open(url, "_blank", "noopener,noreferrer");
});
$("#copy-message").addEventListener("click", async () => {
  const copied = await copyText(preparedMessage);
  $("#copy-message").textContent = copied
    ? "Message copied"
    : "Copy unavailable";
  if (!copied) {
    $("#feedback-message").textContent =
      `Select and copy this message:\n${preparedMessage}`;
    $("#feedback-message").style.whiteSpace = "pre-wrap";
  }
});
$$(".share-project").forEach((button) =>
  button.addEventListener("click", async () => {
    const url = new URL(location.pathname, location.origin).href;
    $(".share-feedback").textContent = (await copyText(url))
      ? "Project link copied."
      : `Project link: ${url}`;
  }),
);
// Keep the mobile contact bar from covering the form or footer.
const mobileContact = $(".mobile-contact");
if ("IntersectionObserver" in window) {
  let formVisible = false,
    footerVisible = false;
  const contactObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.target === form) formVisible = entry.isIntersecting;
        else footerVisible = entry.isIntersecting;
      });
      mobileContact.classList.toggle("is-hidden", formVisible || footerVisible);
    },
    { threshold: 0.03 },
  );
  contactObserver.observe(form);
  contactObserver.observe($(".site-footer"));
}
