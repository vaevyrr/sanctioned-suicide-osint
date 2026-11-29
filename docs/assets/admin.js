(() => {
  const root = document.querySelector("[data-admin-dashboard]");
  if (!root) return;
  const endpoint = root.dataset.apiBase.replace(/\/$/, "");
  const login = root.querySelector("[data-admin-login]");
  const teamLogin = root.querySelector("[data-team-login]");
  const accountManagement = root.querySelector("[data-account-management]");
  const accountsList = root.querySelector("[data-admin-accounts]");
  const tokenInput = root.querySelector("[data-admin-token]");
  const reviewerInput = root.querySelector("[data-reviewer-label]");
  const message = root.querySelector("[data-admin-message]");
  const list = root.querySelector("[data-admin-list]");
  const auditList = root.querySelector("[data-admin-audit-list]");
  const statusFilter = root.querySelector("[data-status-filter]");
  const controls = root.querySelector("[data-admin-controls]");
  let token = "";
  let reviewer = "";

  const say = (text) => { message.textContent = text; };
  const request = async (path, options = {}) => {
    const headers = {
      "authorization": "Bearer " + token,
      "x-reviewer-label": reviewer,
      ...(options.body ? { "content-type": "application/json" } : {}),
      ...(options.headers || {})
    };
    const res = await fetch(endpoint + path, { ...options, headers, cache: "no-store" });
    let data = {};
    try { data = await res.json(); } catch (_) {}
    if (!res.ok) throw new Error(data.error || "Request failed.");
    return data;
  };
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const field = (labelText, control) => {
    const wrap = element("label", null, "admin-field");
    wrap.append(element("span", labelText), control);
    return wrap;
  };
  const button = (text, action, className) => {
    const b = element("button", text, className);
    b.type = "button";
    b.addEventListener("click", action);
    return b;
  };
  const loadAccounts = async () => {
    const data = await request("/api/admin/accounts");
    accountsList.replaceChildren();
    if (!data.accounts.length) { accountsList.append(element("p", "No team access requests.")); return; }
    for (const account of data.accounts) {
      const card = element("article", null, "application-record");
      card.append(element("h3", account.display_name + " · " + account.status));
      card.append(element("p", account.email + " · " + account.account_type + " · " + new Date(account.created_at).toLocaleString()));
      if (account.account_type === "team" && account.status === "pending") {
        card.append(button("Approve team access", async () => {
          try { await request("/api/admin/accounts/" + encodeURIComponent(account.id), { method: "PATCH", body: JSON.stringify({ status: "active" }) }); say("Approved " + account.email + "."); await loadAccounts(); }
          catch (error) { say(error.message); }
        }));
        card.append(button("Reject request", async () => {
          try { await request("/api/admin/accounts/" + encodeURIComponent(account.id), { method: "PATCH", body: JSON.stringify({ status: "rejected" }) }); say("Rejected " + account.email + "."); await loadAccounts(); }
          catch (error) { say(error.message); }
        }, "admin-danger"));
      } else if (account.account_type === "team" && account.status === "active") {
        card.append(button("Suspend team access", async () => {
          try { await request("/api/admin/accounts/" + encodeURIComponent(account.id), { method: "PATCH", body: JSON.stringify({ status: "suspended" }) }); say("Suspended " + account.email + "."); await loadAccounts(); }
          catch (error) { say(error.message); }
        }, "admin-danger"));
      }
      accountsList.append(card);
    }
  };
  const loadAudit = async () => {
    const data = await request("/api/admin/audit?limit=100");
    auditList.replaceChildren();
    if (!data.events.length) {
      auditList.append(element("p", "No administrative events recorded yet."));
      return;
    }
    for (const event of data.events) {
      const card = element("article", null, "application-record audit-record");
      const title = element("h3", event.action.replaceAll("_", " "));
      const detail = element("p", [
        event.application_reference,
        event.from_status ? "From: " + event.from_status : "",
        event.to_status ? "To: " + event.to_status : "",
        event.actor_label || "reviewer",
        event.created_at ? new Date(event.created_at).toLocaleString() : ""
      ].filter(Boolean).join(" · "));
      card.append(title, detail);
      auditList.append(card);
    }
  };
  const load = async () => {
    say("Loading applications…");
    const query = statusFilter.value ? "?status=" + encodeURIComponent(statusFilter.value) : "";
    const data = await request("/api/admin/applications" + query);
    render(data.applications || []);
    say((data.applications || []).length + " application(s) loaded.");
  };
  const render = (items) => {
    list.replaceChildren();
    if (!items.length) {
      list.append(element("p", "No applications found."));
      return;
    }
    for (const item of items) {
      const card = element("article", null, "application-record");
      card.append(element("h3", item.reference + " — " + (item.preferred_name || item.discord_username)));
      card.append(element("p", item.discord_username + " · " + new Date(item.submitted_at).toLocaleString()));
      card.append(element("p", "Roles: " + (Array.isArray(item.roles) ? item.roles.join(", ") : "")));
      card.append(element("p", item.introduction));
      if (item.skills) card.append(element("p", "Skills: " + item.skills));
      if (item.availability) card.append(element("p", "Availability: " + item.availability));
      if (item.collaboration) card.append(element("p", "Collaboration: " + item.collaboration));
      if (item.examples_url) {
        const a = element("a", "Applicant work example");
        a.href = item.examples_url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        card.append(a);
      }
      const status = document.createElement("select");
      status.setAttribute("aria-label", "Application status for " + item.reference);
      for (const value of ["pending", "reviewing", "waitlisted", "accepted", "declined"]) {
        const option = element("option", value);
        option.value = value;
        option.selected = value === item.status;
        status.append(option);
      }
      const notes = document.createElement("textarea");
      notes.rows = 4;
      notes.maxLength = 4000;
      notes.value = item.reviewer_notes || "";
      notes.setAttribute("aria-label", "Private reviewer notes for " + item.reference);
      notes.placeholder = "Private reviewer notes — never copied to Google Sheets";
      const save = button("Save review", async () => {
        save.disabled = true;
        try {
          await request("/api/admin/applications/" + encodeURIComponent(item.id), {
            method: "PATCH",
            body: JSON.stringify({ status: status.value, reviewer_notes: notes.value })
          });
          say("Saved review for " + item.reference + ".");
          await loadAudit();
        } catch (error) { say(error.message); }
        finally { save.disabled = false; }
      });
      const sync = button("Retry Sheets sync", async () => {
        sync.disabled = true;
        try {
          await request("/api/admin/applications/" + encodeURIComponent(item.id) + "/sync", { method: "POST" });
          say("Google Sheets copy updated for " + item.reference + ".");
          await loadAudit();
        } catch (error) { say(error.message); }
        finally { sync.disabled = false; }
      });
      const remove = button("Delete application", async () => {
        if (!window.confirm("Permanently delete " + item.reference + " from D1 and attempt to remove its Google Sheets copy? This cannot be undone.")) return;
        remove.disabled = true;
        try {
          const result = await request("/api/admin/applications/" + encodeURIComponent(item.id), { method: "DELETE" });
          say(result.warning || ("Deleted " + item.reference + "."));
          await load();
          await loadAudit();
        } catch (error) { say(error.message); }
        finally { remove.disabled = false; }
      }, "admin-danger");
      card.append(field("Review status", status), field("Private reviewer notes", notes));
      const actions = element("div", null, "admin-record-actions");
      actions.append(save, sync, remove);
      card.append(actions);
      list.append(card);
    }
  };

  login.addEventListener("submit", async (event) => {
    event.preventDefault();
    token = tokenInput.value.trim();
    reviewer = reviewerInput.value.trim();
    if (!reviewer) { say("Enter your reviewer label."); return; }
    try {
      await load();
      await loadAudit();
      const isAdminKey = Boolean(tokenInput.value.trim());
      teamLogin.hidden = true;
      accountManagement.hidden = !isAdminKey;
      if (isAdminKey) await loadAccounts().catch(() => say("Applications loaded; account management is unavailable."));
      tokenInput.value = "";
      login.hidden = true;
      controls.hidden = false;
    } catch (_) {
      token = "";
      say("Access denied or the admin service is unavailable. Check the key and Worker deployment.");
    }
  });
  teamLogin.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(teamLogin);
    const button = teamLogin.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const res = await fetch(endpoint + "/api/auth/login", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), password: data.get("password") }), cache: "no-store", credentials: "omit"
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.token || result.account.account_type !== "team") throw new Error(result.error || "Team sign-in failed.");
      token = result.token;
      reviewer = result.account.display_name;
      await load();
      await loadAudit();
      teamLogin.reset();
      teamLogin.hidden = true;
      login.hidden = true;
      accountManagement.hidden = true;
      controls.hidden = false;
      say("Signed in as approved team reviewer.");
    } catch (error) { token = ""; say(error.message); }
    finally { button.disabled = false; }
  });
  statusFilter.addEventListener("change", () => load().catch(error => say(error.message)));
  root.querySelector("[data-refresh]").addEventListener("click", () => load().catch(error => say(error.message)));
  root.querySelector("[data-audit-refresh]").addEventListener("click", () => loadAudit().then(() => say("Audit log refreshed.")).catch(error => say(error.message)));
  root.querySelector("[data-admin-logout]").addEventListener("click", async () => {
    try { await request("/api/auth/logout", { method: "POST" }); } catch (_) {}
    token = "";
    reviewer = "";
    list.replaceChildren();
    auditList.replaceChildren();
    login.hidden = false;
    teamLogin.hidden = false;
    accountManagement.hidden = true;
    controls.hidden = true;
    say("Signed out. The access key was cleared from page memory.");
  });
})();
