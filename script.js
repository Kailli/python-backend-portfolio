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

const dialog = document.querySelector(".video-dialog");
const videoFrame = dialog.querySelector(".video-frame");
const videoLink = document.getElementById("video-link");
let videoTrigger;

if (typeof dialog.showModal === "function") {
  const preview = new URL(videoLink.href);
  preview.pathname = preview.pathname.replace(/\/view\/?$/, "/preview");
  preview.search = "";
  const triggers = [videoLink, document.querySelector('#contact [data-link="video-link"]')];

  triggers.forEach((trigger) => {
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      videoTrigger = trigger;
      dialog.showModal();

      const player = document.createElement("iframe");
      player.title = "Eaint Thwin Kyaw’s introduction video";
      player.src = preview.href;
      player.allowFullscreen = true;
      videoFrame.append(player);
    });
  });

  dialog.addEventListener("close", () => {
    videoFrame.replaceChildren();
    videoTrigger.focus();
  });
}
