(() => {
  "use strict";
  const root = document.querySelector("[data-account-portal]");
  if (!root) return;
  const api = root.dataset.apiBase.replace(/\/$/, "");
  const key = "elarumi_session";
  const loginForm = root.querySelector("[data-account-login]");
  const registerForm = root.querySelector("[data-account-register]");
  const message = root.querySelector("[data-account-message]");
  const panel = root.querySelector("[data-account-panel]");
  const authForms = root.querySelector("[data-account-forms]");
  const applications = root.querySelector("[data-my-applications]");
  let token = "";

  const say = value => { message.textContent = value; };
  const request = async (path, options = {}) => {
    const headers = { ...(options.body ? { "content-type": "application/json" } : {}), ...(token ? { authorization: "Bearer " + token } : {}) };
    const res = await fetch(api + path, { ...options, headers: { ...headers, ...(options.headers || {}) }, cache: "no-store", credentials: "omit" });
    let data = {};
    try { data = await res.json(); } catch (_) {}
    if (!res.ok) throw new Error(data.error || "Request failed.");
    return data;
  };
  const showAccount = async account => {
    authForms.hidden = true;
    panel.hidden = false;
    root.querySelector("[data-account-name]").textContent = account.display_name + " · " + account.account_type;
    await loadApplications();
  };
  const loadApplications = async () => {
    applications.replaceChildren();
    if (!token) return;
    if (root.dataset.accountType === "team") {
      const note = document.createElement("p");
      note.textContent = "Your approved team account can access the private recruitment dashboard.";
      const link = document.createElement("a");
      link.href = root.dataset.adminUrl;
      link.textContent = "Open Recruitment Dashboard";
      applications.append(note, link);
      return;
    }
    const data = await request("/api/my/applications");
    if (!data.applications.length) {
      applications.textContent = "No applications are linked to this account yet.";
      return;
    }
    for (const item of data.applications) {
      const card = document.createElement("article");
      card.className = "application-record";
      const title = document.createElement("h3");
      title.textContent = item.reference;
      const detail = document.createElement("p");
      detail.textContent = "Status: " + item.status + " · Submitted: " + new Date(item.submitted_at).toLocaleString();
      card.append(title, detail);
      applications.append(card);
    }
  };
  const setSession = async data => {
    token = data.token;
    sessionStorage.setItem(key, token);
    root.dataset.accountType = data.account.account_type;
    await showAccount(data.account);
    say("Signed in successfully.");
  };

  loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(loginForm);
    const button = loginForm.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const result = await request("/api/auth/login", { method: "POST", body: JSON.stringify({ email: data.get("email"), password: data.get("password") }) });
      loginForm.reset();
      await setSession(result);
    } catch (error) { say(error.message); }
    finally { button.disabled = false; }
  });

  registerForm.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(registerForm);
    if (data.get("password") !== data.get("confirm_password")) { say("The passwords do not match."); return; }
    const button = registerForm.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const result = await request("/api/auth/register", { method: "POST", body: JSON.stringify({
        email: data.get("email"), display_name: data.get("display_name"),
        password: data.get("password"), account_type: data.get("account_type")
      }) });
      registerForm.reset();
      if (result.pending_approval) {
        say(result.message);
      } else {
        await setSession(result);
      }
    } catch (error) { say(error.message); }
    finally { button.disabled = false; }
  });

  root.querySelector("[data-account-logout]").addEventListener("click", async () => {
    try { await request("/api/auth/logout", { method: "POST" }); } catch (_) {}
    token = "";
    sessionStorage.removeItem(key);
    panel.hidden = true;
    authForms.hidden = false;
    applications.replaceChildren();
    say("You have been signed out.");
  });

  const existing = sessionStorage.getItem(key);
  if (existing) {
    token = existing;
    request("/api/auth/me").then(data => showAccount(data.account)).catch(() => {
      token = "";
      sessionStorage.removeItem(key);
      say("Your session expired. Please sign in again.");
    });
  }
})();