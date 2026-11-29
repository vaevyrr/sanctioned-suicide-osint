---
layout: page
title: "Search the Publication"
description: "Search Elarumi's public investigation reports, source notes, timelines, methodology and accountability records."
permalink: /search/
---

<p class="section-kicker">PUBLICATION DISCOVERY</p>

Search the public research archive by keyword. Results are generated from pages published on this website; this search does not send your query to an external search provider.

<div class="search-panel" data-site-search data-index="{{ '/search-index.json' | relative_url }}">
  <div class="search-controls">
    <label for="site-search-query">Search terms
      <input id="site-search-query" type="search" name="q" placeholder="Try: Ofcom, archive, RDAP, methodology…" autocomplete="off" enterkeyhint="search">
    </label>
    <label for="site-search-category">Filter by section
      <select id="site-search-category">
        <option value="all">All sections</option>
        <option value="investigation">Investigation</option>
        <option value="evidence">Evidence &amp; sources</option>
        <option value="method">Methodology</option>
        <option value="accountability">Transparency &amp; corrections</option>
        <option value="safety">Reader safety</option>
        <option value="publication">Publication information</option>
      </select>
    </label>
    <button class="search-clear" type="button" data-search-clear>Clear</button>
  </div>
  <p class="search-help">Search titles, summaries and page text. Use a few specific terms for more focused results.</p>
  <p class="search-status" data-search-status role="status" aria-live="polite">Loading the public search index…</p>
  <div class="search-results" data-search-results aria-label="Search results"></div>
</div>

## Search and evidence standards

Search results are navigation aids, not evidence assessments. A result appearing here does not mean its contents independently establish a claim. Check the cited source, date, context and limitation in the relevant publication.

The search index contains public publication pages only. Private account and administration pages, application forms and feedback submissions are not indexed. Search terms stay in your browser and are not transmitted to a search analytics service.
