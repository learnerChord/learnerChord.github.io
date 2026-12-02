const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");

function syncThemeLabel() {
  const isDark = root.dataset.theme === "dark";
  const next = isDark ? "light" : "dark";
  themeToggle.setAttribute("aria-label", `Switch to ${next} theme`);
  themeToggle.title = `Switch to ${next} theme`;
}

if (themeToggle) {
  syncThemeLabel();

  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (_) {}
    syncThemeLabel();
  });
}

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav-links");

function setNavOpen(open) {
  if (!navToggle || !nav) return;
  nav.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setNavOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setNavOpen(false);
  });

  const desktop = matchMedia("(min-width: 721px)");
  desktop.addEventListener("change", (event) => {
    if (event.matches) setNavOpen(false);
  });
}

const portrait = document.querySelector(".portrait");
let usedFallback = false;

if (portrait) {
  portrait.addEventListener("error", () => {
    if (usedFallback) return;
    usedFallback = true;
    portrait.src = "assets/portrait.svg";
  });
}
