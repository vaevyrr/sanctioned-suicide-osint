(() => {
  const form = document.querySelector("[data-application-form]");
  if (!form) return;
  const endpoint = form.dataset.apiBase;
  const result = document.querySelector("[data-application-result]");
  const submit = form.querySelector('button[type="submit"]');
  if (!endpoint || endpoint.includes("REPLACE_WITH")) {
    result.textContent = "Applications are not open yet. Please check back shortly.";
    submit.disabled = true;
    return;
  }
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    result.textContent = "";
    submit.disabled = true;
    submit.textContent = "Submitting…";
    const data = new FormData(form);
    const payload = {
      discord_username: data.get("discord_username"),
      preferred_name: data.get("preferred_name"),
      roles: data.getAll("roles"),
      introduction: data.get("introduction"),
      skills: data.get("skills"),
      examples_url: data.get("examples_url"),
      availability: data.get("availability"),
      collaboration: data.get("collaboration"),
      standards_agreed: data.get("standards_agreed") === "on",
      website: data.get("website")
    };
    try {
      const response = await fetch(endpoint.replace(/\/$/, "") + "/api/applications", {
        method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload)
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Submission failed.");
      form.reset();
      result.textContent = `Thank you. Your application was received. Reference: ${body.reference}. Please keep this reference for your records.`;
      result.focus();
    } catch (error) {
      result.textContent = error.message || "We could not submit your application. Please try again later.";
    } finally {
      submit.disabled = false;
      submit.textContent = "Submit application";
    }
  });
})();
