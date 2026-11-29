(() => {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const backToTop = document.querySelector(".back-to-top");
  const storedTheme = (() => {
    try { return localStorage.getItem("elarumi-theme"); } catch (_) { return null; }
  })();

  const setTheme = (theme) => {
    root.dataset.theme = theme;
    if (toggle) {
      const isDark = theme === "dark";
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
      const label = toggle.querySelector(".theme-label");
      if (label) label.textContent = isDark ? "Dark" : "Light";
    }
  };

  const systemDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(storedTheme || (systemDark ? "dark" : "light"));

  toggle?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("elarumi-theme", next); } catch (_) { /* preference storage is optional */ }
  });

  const updateTopButton = () => {
    if (!backToTop) return;
    backToTop.hidden = window.scrollY < 480;
  };
  window.addEventListener("scroll", updateTopButton, { passive: true });
  updateTopButton();
  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
})();
