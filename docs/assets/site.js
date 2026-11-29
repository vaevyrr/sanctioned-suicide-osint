(() => {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const topButton = document.querySelector(".back-to-top");
  let saved = null;
  try { saved = localStorage.getItem("elarumi-theme"); } catch (_) {}
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(theme === "dark"));
      toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      const label = toggle.querySelector(".theme-label");
      if (label) label.textContent = theme === "dark" ? "Light" : "Dark";
    }
  };
  setTheme(saved || (prefersDark ? "dark" : "light"));
  toggle?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("elarumi-theme", next); } catch (_) {}
  });
  const onScroll = () => { if (topButton) topButton.hidden = window.scrollY < 500; };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Quick exit: replace the current history entry and navigate immediately.
  // This does not close the browser tab or erase browser history.
  document.querySelectorAll("[data-quick-exit]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      try {
        window.location.replace("https://www.google.com/search");
      } catch (_) {
        window.location.href = "https://www.google.com/search";
      }
    });
  });
  topButton?.addEventListener("click", () => {
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
})();