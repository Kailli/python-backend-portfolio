const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");

function closeNavigation() {
  if (navToggle.getAttribute("aria-expanded") !== "true") return false;
  navToggle.setAttribute("aria-expanded", "false");
  return true;
}

navToggle.hidden = false;
navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
});

siteNav.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !closeNavigation()) return;

  const target = document.querySelector(link.hash);
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
});

document.querySelector(".site-header").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && closeNavigation()) {
    navToggle.focus();
  }
});

document.querySelectorAll("[data-link]").forEach((link) => {
  const source = document.getElementById(link.dataset.link);
  link.href = source.href;
  if (source.target) {
    link.target = source.target;
    link.rel = source.rel;
  }
});
