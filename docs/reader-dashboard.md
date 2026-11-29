---
layout: page
title: "Reader Dashboard"
description: "A private, browser-local reading list and progress tracker for public Elarumi investigation pages."
permalink: /reader-dashboard/
---

## Your reading space

Save public pages to revisit and mark pages as read. This dashboard stores its list only in this browser using local storage. It does not create an account, send reading activity to Elarumi, or sync between devices.

<div class="reader-dashboard" data-reader-dashboard>
  <div class="reader-dashboard-toolbar">
    <p data-reader-summary role="status" aria-live="polite">Loading your local reading list…</p>
    <button type="button" data-reader-export>Export reading list</button>
    <button type="button" class="reader-danger" data-reader-clear>Clear local data</button>
  </div>
  <section aria-labelledby="reader-saved-title"><h2 id="reader-saved-title">Saved pages</h2><div class="reader-items" data-reader-saved><p>Nothing saved yet. Use “Save to reading list” on a public page.</p></div></section>
  <section aria-labelledby="reader-read-title"><h2 id="reader-read-title">Pages marked as read</h2><div class="reader-items" data-reader-read><p>No pages marked as read yet.</p></div></section>\n  <section aria-labelledby="reader-progress-title"><h2 id="reader-progress-title">Reading progress</h2><div class="reader-items" data-reader-progress><p>Reading progress will appear here as you browse public pages.</p></div></section>
</div>

## Privacy and device limits

Your reading list is stored in this browser profile only. Clearing site data, using private browsing, or changing devices may remove or hide it. Export a JSON copy if you want a backup. The export contains page titles and URLs you chose to save; review it before sharing.

This is a convenience feature, not a secure storage system. Do not save confidential, sensitive or identifying information here.
