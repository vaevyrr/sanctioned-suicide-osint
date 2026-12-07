(() => {
  "use strict";
  const API = "https://elarumi-investigates-applications.xenny8992.workers.dev";
  const KEY = "ei_research_session";
  const byId = id => document.getElementById(id);
  const lock = byId("research-lock");
  const workspace = byId("research-workspace");
  const loginStatus = byId("research-login-status");
  const saveStatus = byId("research-save-status");
  let token = sessionStorage.getItem(KEY) || "";

  async function request(path, options = {}) {
    const response = await fetch(API + path, {
      ...options,
      headers: { "content-type": "application/json", ...(token ? { authorization: "Bearer " + token } : {}), ...(options.headers || {}) }
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Request failed.");
    return data;
  }
  function showSignedOut(message = "") {
    token = "";
    sessionStorage.removeItem(KEY);
    lock.hidden = false;
    workspace.hidden = true;
    loginStatus.textContent = message;
  }
  function renderRecords(records) {
    const root = byId("research-records");
    root.replaceChildren();
    if (!records.length) {
      const p = document.createElement("p");
      p.textContent = "No research records have been added yet.";
      root.append(p);
      return;
    }
    for (const record of records) {
      const article = document.createElement("article");
      const heading = document.createElement("h3");
      heading.textContent = record.title;
      const meta = document.createElement("p");
      meta.textContent = [record.category, record.observed_at || "Date not recorded", record.status, "Confidence: " + record.confidence].join(" · ");
      const summary = document.createElement("p");
      summary.textContent = record.summary;
      const ref = document.createElement("p");
      ref.textContent = record.evidence_ref ? "Evidence reference: " + record.evidence_ref : "No evidence reference supplied.";
      const notes = document.createElement("p");
      notes.textContent = record.notes || "";
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Delete record";
      remove.addEventListener("click", async () => {
        if (!confirm("Delete this research record?")) return;
        try { await request("/api/research/records/" + encodeURIComponent(record.id), { method: "DELETE" }); await loadRecords(); }
        catch (error) { alert(error.message); }
      });
      article.append(heading, meta, summary, ref, notes, remove);
      root.append(article);
    }
  }
  async function loadRecords() {
    const data = await request("/api/research/records");
    renderRecords(data.records || []);
  }
  async function enter(account) {
    if (!account || account.account_type !== "team" || account.status !== "active") {
      showSignedOut("This directory is limited to approved team accounts.");
      return;
    }
    lock.hidden = true;
    workspace.hidden = false;
    byId("research-account").textContent = "Signed in as " + account.display_name + " (" + account.email + ")";
    await loadRecords();
  }
  byId("research-login").addEventListener("submit", async event => {
    event.preventDefault();
    loginStatus.textContent = "Signing in…";
    try {
      const data = await request("/api/auth/login", { method: "POST", body: JSON.stringify({ email: byId("research-email").value, password: byId("research-password").value }) });
      if (!data.account || data.account.account_type !== "team" || data.account.status !== "active") throw new Error("Only approved team accounts can use this directory.");
      token = data.token;
      sessionStorage.setItem(KEY, token);
      await enter(data.account);
      loginStatus.textContent = "";
    } catch (error) { showSignedOut(error.message); }
  });
  byId("research-logout").addEventListener("click", async () => {
    try { await request("/api/auth/logout", { method: "POST", body: "{}" }); } catch (_) {}
    showSignedOut("You have signed out.");
  });
  byId("research-record-form").addEventListener("submit", async event => {
    event.preventDefault();
    saveStatus.textContent = "Saving…";
    const value = id => byId(id).value.trim();
    try {
      await request("/api/research/records", { method: "POST", body: JSON.stringify({
        title: value("record-title"), category: value("record-category"), observed_at: value("record-date"),
        status: value("record-status"), confidence: value("record-confidence"), summary: value("record-summary"),
        evidence_ref: value("record-evidence"), notes: value("record-notes")
      }) });
      byId("research-record-form").reset();
      saveStatus.textContent = "Record saved.";
      await loadRecords();
    } catch (error) { saveStatus.textContent = error.message; }
  });
  if (token) {
    request("/api/auth/me").then(data => enter(data.account)).catch(() => showSignedOut("Please sign in."));
  }
})();