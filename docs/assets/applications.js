(() => {
  "use strict";

  const form = document.querySelector("[data-application-form]");
  if (!form) return;

  const endpoint = form.dataset.endpoint;
  const result = form.querySelector("[data-application-result]");
  const submit = form.querySelector('button[type="submit"]');
  const originalButtonText = submit.textContent.trim();

  const optional = (value) => {
    const cleaned = String(value || "").trim();
    return cleaned ? cleaned : undefined;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const sessionToken = sessionStorage.getItem("elarumi_session") || "";
    if (!sessionToken) {
      result.dataset.state = "error";
      result.textContent = "Please sign in to your applicant account before submitting. Open the Account page to register or sign in.";
      result.focus();
      return;
    }
    const data = new FormData(form);
    const roles = data.getAll("roles");
    const payload = {
      discord_username: String(data.get("discord_username") || "").trim(),
      introduction: String(data.get("introduction") || "").trim(),
      roles,
      availability: String(data.get("availability") || "").trim(),
      standards_agreed: data.get("standards_agreed") === "on",
      website: String(data.get("website") || "")
    };

    const preferredName = optional(data.get("preferred_name"));
    const skills = optional(data.get("skills"));
    const examplesUrl = optional(data.get("examples_url"));
    const collaboration = optional(data.get("collaboration"));

    if (preferredName) payload.preferred_name = preferredName;
    if (skills) payload.skills = skills;
    if (examplesUrl) payload.examples_url = examplesUrl;
    if (collaboration) payload.collaboration = collaboration;

    result.textContent = "";
    result.removeAttribute("data-state");
    submit.disabled = true;
    submit.textContent = "Submitting…";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + sessionToken },
        body: JSON.stringify(payload),
        credentials: "omit",
        mode: "cors"
      });

      let body = {};
      try {
        body = await response.json();
      } catch {
        body = {};
      }

      if (response.status === 201 && body.ok === true && body.reference) {
        form.reset();
        result.dataset.state = "success";
        result.textContent = `Application received successfully. Your reference number is ${String(body.reference)}. Keep this reference for your records.`;
        result.focus();
        return;
      }

      result.dataset.state = "error";
      if (response.status === 409) {
        result.textContent = body.error || "You already have an active application.";
      } else if (response.status === 401) {
        result.textContent = "Your applicant session has expired. Please sign in again and resubmit.";
      } else if (response.status === 400) {
        result.textContent = "Some application details are missing or invalid. Please review the required fields and try again.";
      } else if (response.status === 403) {
        result.textContent = "The application service rejected this website origin. Please contact the site administrator; your application was not submitted.";
      } else if (response.status === 429) {
        result.textContent = "The daily application limit of 5 submissions has been reached for this visitor. Please try again tomorrow.";
      } else if (response.status === 503) {
        result.textContent = "The application service is temporarily unable to save applications. Please try again later.";
      } else {
        result.textContent = "We could not submit your application. Please try again later.";
      }
      result.focus();
    } catch {
      result.dataset.state = "error";
      result.textContent = "We could not reach the application service. Check your connection and try again later.";
      result.focus();
    } finally {
      submit.disabled = false;
      submit.textContent = originalButtonText;
    }
  });
})();
