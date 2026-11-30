const projects = {
  swasthi: {
    name: "Swasthi",
    type: "Residential",
    description:
      "A sculpted residential elevation with expressive balconies and a distinctive silhouette. Explore a different perspective on everyday living.",
    images: [
      {
        file: "swasthi",
        alt: "Swasthi front elevation with landscaped surroundings",
      },
      {
        file: "swasthi-side",
        alt: "Swasthi side elevation showing the layered balconies",
      },
    ],
  },
  abhivruddhi: {
    name: "Abhivruddhi",
    type: "Commercial",
    description:
      "A contemporary commercial frontage defined by generous glazing, vertical accents, and a strong street presence. A setting for your next business chapter.",
    images: [
      {
        file: "abhivruddhi",
        alt: "Abhivruddhi front elevation with glazed storefronts",
      },
      {
        file: "abhivruddhi-side",
        alt: "Abhivruddhi alternate elevation and corner frontage",
      },
    ],
  },
  "shwet-elite": {
    name: "Shwet Elite",
    type: "Residential",
    description:
      "Crisp white frames, recessed balconies, and a composed facade give Shwet Elite its distinctive residential character.",
    images: [{ file: "shwet-elite", alt: "Shwet Elite residential elevation" }],
  },
  "shreesha-residency": {
    name: "Shreesha Residency",
    type: "Residential",
    description:
      "A balanced composition of light and dark surfaces, with sheltered balconies and a clearly framed entrance. Residential design with an individual identity.",
    images: [
      {
        file: "shreesha-residency",
        alt: "Shreesha Residency architectural elevation",
      },
    ],
  },
  "vardhan-square": {
    name: "Vardhan Square",
    type: "Commercial",
    description:
      "A bold glazed facade and clean horizontal forms create a recognizable commercial presence. Explore a space shaped around business possibilities.",
    images: [
      {
        file: "vardhan-square",
        alt: "Vardhan Square commercial architectural elevation",
      },
    ],
  },
  "vinayaka-bliss": {
    name: "Vinayaka Bliss",
    type: "Residential",
    description:
      "Open balconies and angular rooflines give this residential elevation a lively rhythm. A distinctive canvas for a place to call home.",
    images: [
      {
        file: "vinayaka-bliss",
        alt: "Vinayaka Bliss residential architectural elevation",
      },
    ],
  },
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [
  ...scope.querySelectorAll(selector),
];
const menuToggle = $(".menu-toggle");
const nav = $("#main-nav");
const projectDialog = $("#project-dialog");
const privacyDialog = $("#privacy-dialog");
let activeProject = null;
let imageIndex = 0;
let previousHash = "#projects";
let preparedMessage = "";

$("#year").textContent = new Date().getFullYear();
function closeMenu({ returnFocus = false } = {}) {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  nav.classList.remove("is-open");
  if (returnFocus) menuToggle.focus();
}
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
  nav.classList.toggle("is-open", open);
});
$$("a", nav).forEach((link) =>
  link.addEventListener("click", () => closeMenu()),
);
document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-header")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuToggle.getAttribute("aria-expanded") === "true"
  )
    closeMenu({ returnFocus: true });
});
window.matchMedia("(min-width: 641px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

$$(".filter").forEach((button) =>
  button.addEventListener("click", () => {
    $$(".filter").forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle("active", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });
    const category = button.dataset.filter;
    let count = 0;
    $$(".project-card").forEach((card) => {
      const visible = category === "all" || card.dataset.category === category;
      card.hidden = !visible;
      if (visible) count++;
    });
    $(".project-count").textContent =
      `${count} ${category === "all" ? "" : `${category} `}projects`;
  }),
);

function syncModalState() {
  document.body.classList.toggle("modal-open", Boolean($("dialog[open]")));
}
function updateGallery() {
  if (!activeProject) return;
  const project = projects[activeProject];
  const image = project.images[imageIndex];
  $("#gallery-image").src = `./assets/projects/${image.file}.webp`;
  $("#gallery-image").alt = image.alt;
  $("#gallery-count").textContent =
    `${imageIndex + 1} / ${project.images.length}`;
  $("#gallery-prev").disabled = project.images.length === 1;
  $("#gallery-next").disabled = project.images.length === 1;
  $("#project-image-download").href = `./assets/projects/${image.file}.webp`;
  $("#project-image-download").download = `RSB-${image.file}-elevation.webp`;
  $$(".gallery-thumb").forEach((thumb, i) =>
    thumb.setAttribute("aria-pressed", String(i === imageIndex)),
  );
}
function showProject(id, updateUrl = true) {
  const project = projects[id];
  if (!project) return;
  if (!location.hash.startsWith("#project-"))
    previousHash = location.hash || "#projects";
  activeProject = id;
  imageIndex = 0;
  $("#dialog-project-name").textContent = project.name;
  $("#dialog-project-type").textContent =
    `${project.type.toUpperCase()} · THE RSB COLLECTION`;
  $("#dialog-project-description").textContent = project.description;
  $("#share-status").textContent = "";
  $("#project-share").textContent = "Copy project link";
  const thumbnails = $("#gallery-thumbnails");
  thumbnails.replaceChildren();
  thumbnails.hidden = project.images.length < 2;
  project.images.forEach((image, index) => {
    const button = document.createElement("button");
    button.className = "gallery-thumb";
    button.type = "button";
    button.setAttribute("aria-label", `View ${image.alt}`);
    button.setAttribute("aria-pressed", String(index === 0));
    const img = document.createElement("img");
    img.src = `./assets/projects/${image.file}-small.webp`;
    img.alt = "";
    button.append(img);
    button.addEventListener("click", () => {
      imageIndex = index;
      updateGallery();
    });
    thumbnails.append(button);
  });
  updateGallery();
  if (updateUrl) history.pushState(null, "", `#project-${id}`);
  if (!projectDialog.open) projectDialog.showModal();
  syncModalState();
}
$$("[data-project]").forEach((button) =>
  button.addEventListener("click", () => showProject(button.dataset.project)),
);
function stepGallery(direction) {
  if (!activeProject) return;
  imageIndex =
    (imageIndex + direction + projects[activeProject].images.length) %
    projects[activeProject].images.length;
  updateGallery();
}
$("#gallery-prev").addEventListener("click", () => stepGallery(-1));
$("#gallery-next").addEventListener("click", () => stepGallery(1));
projectDialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    stepGallery(event.key === "ArrowLeft" ? -1 : 1);
  }
});
for (const dialog of [projectDialog, privacyDialog]) {
  $(".dialog-close", dialog).addEventListener("click", () => dialog.close());
  // A click outside the dialog's rectangle is a backdrop click, including on touch.
  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    if (
      event.target === dialog &&
      (event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom)
    )
      dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (dialog === projectDialog && location.hash.startsWith("#project-"))
      history.replaceState(null, "", previousHash);
    syncModalState();
  });
}
function handleProjectHash() {
  const id = location.hash.replace("#project-", "");
  if (location.hash.startsWith("#project-") && projects[id])
    showProject(id, false);
  else if (projectDialog.open) projectDialog.close();
}
window.addEventListener("hashchange", handleProjectHash);
handleProjectHash();

$("#project-enquire").addEventListener("click", () => {
  const project = projects[activeProject];
  $("#project").value = project.name;
  $("#reason").value =
    project.type === "Residential" ? "Finding a home" : "Commercial property";
  projectDialog.close();
  location.hash = "contact";
  $("#name").focus({ preventScroll: true });
});
$$("[data-reason]").forEach((link) =>
  link.addEventListener("click", () => {
    $("#reason").value = link.dataset.reason;
  }),
);
$("#privacy-open").addEventListener("click", () => {
  privacyDialog.showModal();
  syncModalState();
});

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
$("#project-share").addEventListener("click", async () => {
  const url = new URL(`#project-${activeProject}`, location.href).href;
  const copied = await copyText(url);
  $("#share-status").textContent = copied
    ? "Project link copied."
    : `Project link: ${url}`;
});

const form = $("#enquiry-form");
for (const input of [$("#name"), $("#message")])
  input.addEventListener("input", () => input.setCustomValidity(""));
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#name").value.trim();
  const message = $("#message").value.trim();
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
  const project = $("#project").value;
  const reply = $("#reply").value.trim();
  preparedMessage = [
    "Hello RSB Construction,",
    "",
    `My name is ${name}.`,
    `Reason: ${reason}`,
    project ? `Project: ${project}` : "",
    reply ? `Contact: ${reply}` : "",
    "",
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");
  const channel = event.submitter?.value || "whatsapp";
  const url =
    channel === "email"
      ? `mailto:piyushnbagad11@gmail.com?subject=${encodeURIComponent(`RSB enquiry: ${project || reason}`)}&body=${encodeURIComponent(preparedMessage)}`
      : `https://wa.me/917588133334?text=${encodeURIComponent(preparedMessage)}`;
  const messageLink = $("#message-link");
  messageLink.href = url;
  messageLink.textContent =
    channel === "email" ? "Open email draft" : "Open WhatsApp message";
  $("#feedback-message").textContent =
    channel === "email"
      ? "Your email draft is ready. Review and send it in your email app. If no app opens, copy the message and email it to piyushnbagad11@gmail.com."
      : "Your message is ready. Review and send it in WhatsApp. If a new window did not open, use the link below.";
  $("#copy-message").textContent = "Copy message";
  $("#form-feedback").hidden = false;
  // This is a user-initiated handoff, never a claim that an enquiry was sent.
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

// Show the current section in desktop navigation without scroll-event work.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      $$("a", nav).forEach((link) => {
        if (link.hash === `#${visible.target.id}`)
          link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-20% 0px -55% 0px", threshold: 0 },
  );
  $$("main section[id]").forEach((section) => observer.observe(section));
}
