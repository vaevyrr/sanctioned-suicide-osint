(() => {
  const root = document.querySelector("[data-admin-dashboard]");
  if (!root) return;
  const endpoint = root.dataset.apiBase;
  const login = root.querySelector("[data-admin-login]");
  const tokenInput = root.querySelector("[data-admin-token]");
  const message = root.querySelector("[data-admin-message]");
  const list = root.querySelector("[data-admin-list]");
  const statusFilter = root.querySelector("[data-status-filter]");
  const logout = root.querySelector("[data-admin-logout]");
  let token = "";
  const say = (text) => { message.textContent = text; };
  const request = async (path, options = {}) => {
    const res = await fetch(endpoint.replace(/\/$/, "") + path, {
      ...options, headers: { "content-type": "application/json", "authorization": `Bearer ${token}`, ...(options.headers || {}) }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Request failed.");
    return data;
  };
  const render = (items) => {
    list.replaceChildren();
    if (!items.length) { list.textContent = "No applications found."; return; }
    for (const item of items) {
      const card = document.createElement("article");
      card.className = "application-record";
      const heading = document.createElement("h3");
      heading.textContent = `${item.reference} — ${item.preferred_name || item.discord_username}`;
      const meta = document.createElement("p");
      meta.textContent = `${item.discord_username} · ${new Date(item.submitted_at).toLocaleString()} · ${item.roles.join(", ")}`;
      const intro = document.createElement("p"); intro.textContent = item.introduction;
      const skills = document.createElement("p"); skills.textContent = item.skills || "No additional skills supplied.";
      const status = document.createElement("select");
      for (const value of ["pending","reviewing","waitlisted","accepted","declined"]) {
        const option = document.createElement("option"); option.value = value; option.textContent = value; option.selected = value === item.status; status.append(option);
      }
      const notes = document.createElement("textarea"); notes.rows = 3; notes.maxLength = 4000; notes.placeholder = "Internal reviewer notes"; notes.value = item.reviewer_notes || "";
      const save = document.createElement("button"); save.type = "button"; save.textContent = "Save review";
      save.addEventListener("click", async () => {
        save.disabled = true;
        try { await request(`/api/admin/applications/${encodeURIComponent(item.id)}`, { method: "PATCH", body: JSON.stringify({ status: status.value, reviewer_notes: notes.value }) }); say(`Saved ${item.reference}.`); }
        catch (error) { say(error.message); }
        finally { save.disabled = false; }
      });
      card.append(heading, meta, intro, skills);
      if (item.examples_url) { const a = document.createElement("a"); a.href = item.examples_url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "Applicant work example"; card.append(a); }
      card.append(status, notes, save);
      list.append(card);
    }
  };
  const load = async () => {
    say("Loading applications…");
    const data = await request("/api/admin/applications" + (statusFilter.value ? "?status=" + encodeURIComponent(statusFilter.value) : ""));
    render(data.applications);
    say(`${data.applications.length} application(s) loaded.`);
  };
  login.addEventListener("submit", async (event) => {
    event.preventDefault(); token = tokenInput.value.trim();
    try { await load(); tokenInput.value = ""; login.hidden = true; root.querySelector("[data-admin-controls]").hidden = false; }
    catch (_) { token = ""; say("Access denied. Check the admin key."); }
  });
  statusFilter.addEventListener("change", () => load().catch(error => say(error.message)));
  logout.addEventListener("click", () => { token = ""; list.replaceChildren(); login.hidden = false; root.querySelector("[data-admin-controls]").hidden = true; say("Signed out."); });
})();
