---
layout: page
title: "Recruitment Dashboard"
description: "Private Elarumi Investigates recruitment administration."
permalink: /admin/
sitemap: false
---

<div class="admin-shell" data-admin-dashboard data-api-base="https://REPLACE_WITH_WORKER_SUBDOMAIN.workers.dev">
  <p><strong>Restricted area.</strong> Authorised recruitment staff only. Application information is confidential.</p>
  <form data-admin-login>
    <label for="admin-token">Administrator access key</label>
    <input id="admin-token" data-admin-token type="password" autocomplete="current-password" required>
    <button type="submit">Sign in</button>
  </form>
  <p data-admin-message role="status" aria-live="polite">Sign in to review applications.</p>
  <div data-admin-controls hidden>
    <label for="status-filter">Filter applications</label>
    <select id="status-filter" data-status-filter>
      <option value="">All statuses</option>
      <option value="pending">Pending</option>
      <option value="reviewing">Reviewing</option>
      <option value="waitlisted">Waitlisted</option>
      <option value="accepted">Accepted</option>
      <option value="declined">Declined</option>
    </select>
    <button type="button" data-admin-logout>Sign out</button>
    <div data-admin-list class="application-list"></div>
  </div>
</div>

<script src="{{ '/assets/admin.js' | relative_url }}" defer></script>
