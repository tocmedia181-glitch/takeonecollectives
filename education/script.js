const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Mobile navigation
const menuToggle = $("#menuToggle");
const primaryNav = $("#primaryNav");
function closeMenu() {
  primaryNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}
menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
$$("a", primaryNav).forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

// Programme explorer
const programmeContent = {
  digital: {
    index: "01 / DIGITAL",
    title: "Make technology work for you.",
    description: "Build confidence with the digital tools people use to create, communicate and work.",
    tags: ["Website foundations", "Social media", "Everyday AI tools"]
  },
  creative: {
    index: "02 / CREATIVE",
    title: "Turn ideas into original work.",
    description: "Explore visual communication and storytelling through hands-on creative projects.",
    tags: ["Photography", "Video editing", "Graphic design"]
  },
  career: {
    index: "03 / CAREER",
    title: "Build confidence for your next step.",
    description: "Strengthen the communication and workplace skills that help you present your ideas clearly.",
    tags: ["Spoken communication", "Presentations", "Interview practice"]
  }
};
const tabs = $$(".programme-tab");
function showProgramme(key) {
  const item = programmeContent[key];
  if (!item) return;
  $("#panelIndex").textContent = item.index;
  $("#panelTitle").textContent = item.title;
  $("#panelDescription").textContent = item.description;
  $("#panelTags").replaceChildren(...item.tags.map(tag => {
    const span = document.createElement("span");
    span.textContent = tag;
    return span;
  }));
  tabs.forEach(tab => {
    const active = tab.dataset.programme === key;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => showProgramme(tab.dataset.programme));
  tab.addEventListener("keydown", event => {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(event.key)) return;
    event.preventDefault();
    const direction = ["ArrowDown", "ArrowRight"].includes(event.key) ? 1 : -1;
    const next = (index + direction + tabs.length) % tabs.length;
    tabs[next].focus();
    showProgramme(tabs[next].dataset.programme);
  });
});
showProgramme("digital");

// FAQ: keep one answer open at a time
const faqItems = $$(".faq-list details");
faqItems.forEach(item => item.addEventListener("toggle", () => {
  if (item.open) faqItems.forEach(other => { if (other !== item) other.open = false; });
}));

// Demo enquiry form. Connect EmailJS, Formspree or a backend before going live.
$("#enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  $("#formStatus").textContent =
    "Thank you. This demo form is validated, but it is not connected to an inbox yet. Connect a form service before publishing.";
  $("#formStatus").classList.add("status-success");
});

// Current year
$("#year").textContent = new Date().getFullYear();

// Gentle reveal-on-scroll, with a graceful fallback for older browsers.
const revealTargets = $$(".principles article, .work-card, .journey-steps article, .faq-list details");
revealTargets.forEach(el => el.classList.add("reveal"));
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add("visible"));
}
