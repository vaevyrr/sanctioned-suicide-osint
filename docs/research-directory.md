---
layout: page
title: "Restricted Research Directory"
description: "Authenticated working directory for approved Elarumi Investigates research-team members."
permalink: /research-directory/
robots: noindex,nofollow
---

<div class="research-lock" id="research-lock">
  <p><strong>RESTRICTED — AUTHORISED TEAM MEMBERS ONLY</strong></p>
  <p>Sign in with an active, administrator-approved Elarumi Investigates team account. Applicant accounts and pending team requests cannot access this directory.</p>
  <form id="research-login">
    <label for="research-email">Team account email</label>
    <input id="research-email" type="email" autocomplete="username" required>
    <label for="research-password">Password</label>
    <input id="research-password" type="password" autocomplete="current-password" required>
    <button type="submit">Sign in securely</button>
    <p id="research-login-status" role="status" aria-live="polite"></p>
  </form>
</div>

<section id="research-workspace" hidden>
  <div class="research-toolbar">
    <p id="research-account"></p>
    <button type="button" id="research-logout">Sign out</button>
  </div>
  <h2>Internal research records</h2>
  <p>Record technical observations, evidence classifications and source references. Do not enter direct URLs, hostnames, personal data, private messages or material that would direct readers to harmful content.</p>
  <form id="research-record-form">
    <label for="record-title">Record title</label>
    <input id="record-title" maxlength="140" required>
    <label for="record-category">Category</label>
    <select id="record-category" required>
      <option value="DNS observation">DNS observation</option>
      <option value="Certificate observation">Certificate observation</option>
      <option value="Historical record">Historical record</option>
      <option value="Infrastructure relationship">Infrastructure relationship</option>
      <option value="Regulatory record">Regulatory record</option>
      <option value="Other technical note">Other technical note</option>
    </select>
    <label for="record-date">Observation date</label>
    <input id="record-date" type="date">
    <label for="record-status">Evidence status</label>
    <select id="record-status" required>
      <option value="observed">Observed</option>
      <option value="corroborated">Corroborated</option>
      <option value="unverified">Unverified</option>
      <option value="interpretation">Interpretation</option>
    </select>
    <label for="record-confidence">Confidence</label>
    <select id="record-confidence" required>
      <option value="not-rated">Not rated</option>
      <option value="low">Low</option>
      <option value="medium">Medium</option>
      <option value="high">High</option>
    </select>
    <label for="record-summary">Observation summary</label>
    <textarea id="record-summary" maxlength="1800" required></textarea>
    <label for="record-evidence">Evidence reference (internal ID only)</label>
    <input id="record-evidence" maxlength="120">
    <label for="record-notes">Limitations and reviewer notes</label>
    <textarea id="record-notes" maxlength="1800"></textarea>
    <button type="submit">Save research record</button>
    <p id="research-save-status" role="status" aria-live="polite"></p>
  </form>
  <h2>Saved records</h2>
  <div id="research-records" aria-live="polite"></div>
</section>

<script src="{{ '/assets/research-directory.js' | relative_url }}" defer></script>
