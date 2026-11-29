(() => {
  const forms = [
    { selector: "[data-feedback-form]", result: "[data-feedback-result]", path: "/api/feedback", button: "Send feedback", build: (data) => ({ category: data.get("category"), message: data.get("message"), email: data.get("email"), privacy_acknowledged: data.get("privacy_acknowledged") === "on", website: data.get("website") }) },
    { selector: "[data-newsletter-form]", result: "[data-newsletter-result]", path: "/api/newsletter", button: "Sign up", build: (data) => ({ email: data.get("email"), consent: data.get("consent") === "on", website: data.get("website") }) }
  ];
  for (const config of forms) {
    const form = document.querySelector(config.selector);
    if (!form) continue;
    const result = form.querySelector(config.result);
    const submit = form.querySelector('button[type="submit"]');
    const endpoint = form.dataset.apiBase || "";
    if (!endpoint || endpoint.includes("REPLACE_WITH")) {
      submit.disabled = true;
      result.textContent = config.selector.includes("newsletter")
        ? "Newsletter sign-up is not available yet. The secure service and email confirmation must be configured first."
        : "Feedback submissions are not available yet. The secure submission service must be configured first.";
      continue;
    }
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      submit.disabled = true;
      submit.textContent = "Sending…";
      result.textContent = "";
      try {
        const response = await fetch(endpoint.replace(/\/$/, "") + config.path, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(config.build(new FormData(form)))
        });
        const body = await response.json();
        if (!response.ok) throw new Error(body.error || "We could not process your request.");
        form.reset();
        result.textContent = body.message || (config.path === "/api/newsletter"
          ? "Please check your inbox and confirm your subscription."
          : "Thank you. Your feedback has been received.");
        result.focus();
      } catch (error) {
        result.textContent = error.message || "We could not process your request. Please try again later.";
      } finally {
        submit.disabled = false;
        submit.textContent = config.button;
      }
    });
  }
})();
