// main.js - dark/light mode toggle + image fallbacks
(function () {
  if (window.mainJsLoaded) return;   // don't run twice
  window.mainJsLoaded = true;

  const root = document.documentElement;
  const BUTTON = ".theme-toggle, #theme-toggle";

  // ----- 1. Dark / light mode -----
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    document.querySelectorAll(BUTTON).forEach(function (btn) {
      btn.textContent = theme === "dark" ? "☀️" : "🌙";
      btn.setAttribute("aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const startTheme = saved || (systemDark ? "dark" : "light");
  applyTheme(startTheme);

  // Listen on the whole page, so the button can load after this script
  document.addEventListener("click", function (event) {
    if (!event.target.closest(BUTTON)) return;
    event.preventDefault();
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // ----- 2. Image fallback -----
  function makeFallback(img) {
    const box = document.createElement("div");
    box.className = img.className + " img-fallback";
    box.textContent = img.dataset.initials || img.alt;
    if (img.classList.contains("avatar")) box.style.fontSize = "0.9rem";
    img.replaceWith(box);
  }

  function setUpPage() {
    applyTheme(root.getAttribute("data-theme"));   // set the button icon
    document.querySelectorAll("img[data-fallback]").forEach(function (img) {
      if (img.complete && img.naturalWidth === 0) {
        makeFallback(img);
      } else {
        img.addEventListener("error", function () { makeFallback(img); });
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setUpPage);
  } else {
    setUpPage();
  }
})();
