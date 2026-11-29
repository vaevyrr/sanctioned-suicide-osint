(() => {
  const forms = [
    {
      selector: "[data-feedback-form]",
      result: "[data-feedback-result]",
      button: "Send feedback",
      build: (data) => ({
        type: "feedback",
        category: data.get("category"),
        message: data.get("message"),
        email: data.get("email"),
        privacy_acknowledged: data.get("privacy_acknowledged") === "on",
        website: data.get("website")
      })
    },
    {
      selector: "[data-newsletter-form]",
      result: "[data-newsletter-result]",
      button: "Sign up",
      build: (data) => ({
        type: "newsletter",
        email: data.get("email"),
        consent: data.get("consent") === "on",
        website: data.get("website")
      })
    }
  ];

  for (const config of forms) {
    const form = document.querySelector(config.selector);
    if (!form) continue;
    const result = form.querySelector(config.result);
    const submit = form.querySelector('button[type="submit"]');
    const projectUrl = (form.dataset.apiBase || "").replace(/\/$/, "");
    const publishableKey = form.dataset.apiKey || "";

    if (!projectUrl || projectUrl.includes("YOUR_PROJECT_REF") || !publishableKey || publishableKey.includes("YOUR_SUPABASE_PUBLISHABLE_KEY")) {
      submit.disabled = true;
      result.textContent = config.selector.includes("newsletter")
        ? "Newsletter sign-up is not available yet. The separate backend and email confirmation must be configured first."
        : "Feedback submissions are not available yet. The separate backend must be configured first.";
      continue;
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      submit.disabled = true;
      submit.textContent = "Sending…";
      result.textContent = "";
      try {
        const response = await fetch(projectUrl + "/functions/v1/public-forms", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "apikey": publishableKey
          },
          body: JSON.stringify(config.build(new FormData(form)))
        });
        const body = await response.json();
        if (!response.ok) throw new Error(body.error || "We could not process your request.");
        form.reset();
        result.textContent = body.message || "Thank you. Your request has been received.";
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
