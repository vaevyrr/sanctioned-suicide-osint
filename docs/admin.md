---
layout: page
title: "Recruitment Dashboard"
description: "Private Elarumi Investigates recruitment administration."
permalink: /admin/
sitemap: false
---

<div class="admin-shell" data-admin-dashboard data-api-base="https://elarumi-investigates-applications.xenny8992.workers.dev">
  <div class="admin-warning" role="note">
    <strong>Confidential reviewer area.</strong>
    Use only on a trusted, private device. Do not share screenshots, export applicant information, or paste application content into public channels. The administrator key is a shared bearer credential.
  </div>
  <form data-admin-login>
    <label for="admin-token">Administrator access key</label>
    <input id="admin-token" data-admin-token type="password" autocomplete="current-password" required>
    <label for="reviewer-label">Reviewer label (for the audit log)</label>
    <input id="reviewer-label" data-reviewer-label maxlength="80" autocomplete="nickname" placeholder="Your approved reviewer name" required>
    <button type="submit">Sign in</button>
  </form>
  <form data-team-login class="public-form">
    <h2>Approved team account sign-in</h2>
    <label for="team-login-email">Email address</label>
    <input id="team-login-email" name="email" type="email" autocomplete="username" required>
    <label for="team-login-password">Password</label>
    <input id="team-login-password" name="password" type="password" autocomplete="current-password" required>
    <button type="submit">Sign in as reviewer</button>
  </form>
  <p data-admin-message role="status" aria-live="polite">Sign in to review applications.</p>
  <div data-admin-controls hidden>
    <div class="admin-toolbar">
      <label for="status-filter">Filter applications</label>
      <select id="status-filter" data-status-filter>
        <option value="">All statuses</option>
        <option value="pending">Pending</option>
        <option value="reviewing">Reviewing</option>
        <option value="waitlisted">Waitlisted</option>
        <option value="accepted">Accepted</option>
        <option value="declined">Declined</option>
      </select>
      <button type="button" data-refresh>Refresh</button>
      <button type="button" data-audit-refresh>Refresh audit log</button>
      <button type="button" data-admin-logout>Sign out</button>
    </div>
    <p class="admin-privacy-note">Applications are stored in Cloudflare D1. Google Sheets is an optional working copy, not the source of truth. Use “Retry Sheets sync” if a copy failed. Deletion removes the D1 record and attempts to remove its spreadsheet copy.</p>
    <section data-account-management hidden aria-labelledby="admin-accounts-heading">
      <h2 id="admin-accounts-heading">Team access requests</h2>
      <p>Only the administrator key can manage these requests. Approved team accounts can sign in to review applications.</p>
      <div data-admin-accounts class="application-list"></div>
    </section>
    <section aria-labelledby="admin-applications-heading">
      <h2 id="admin-applications-heading">Applications</h2>
      <div data-admin-list class="application-list"></div>
    </section>
    <section class="admin-audit" aria-labelledby="admin-audit-heading">
      <h2 id="admin-audit-heading">Administrative audit log</h2>
      <p>Records review updates, deletion and manual spreadsheet-sync retries. Reviewer labels are self-entered labels attached to a shared admin key; they are not independently verified identities.</p>
      <div data-admin-audit-list class="application-list"></div>
    </section>
  </div>
</div>

<script src="{{ '/assets/admin.js' | relative_url }}" defer></script>
