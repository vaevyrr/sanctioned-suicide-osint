---
layout: page
title: "Source Relationship Explorer"
description: "A transparent index connecting the public claims in SS-2026-001 to their cited evidence families, with limitations kept visible."
permalink: /source-map/
---

## Follow the evidence trail

This explorer maps the source references already cited in the public claim-to-evidence matrix. It does not calculate truth, confidence or causation. A source can be relevant to a proposition while still failing to establish it.

<div class="relationship-explorer" data-relationship-explorer>
  <label class="explorer-search">Filter by claim or source ID
    <input type="search" data-relationship-filter placeholder="For example C04 or S14…" autocomplete="off">
  </label>
  <p class="explorer-status" data-relationship-status role="status" aria-live="polite">10 claims connected to public source references.</p>
  <div class="relationship-list" data-relationship-list>
    <article class="relationship-card"><h3><a href="{{ '/claims/#c01' | relative_url }}">C01 — Regulatory action</a></h3><p>Sources: <a href="{{ '/evidence/#s01' | relative_url }}">S01</a>, <a href="{{ '/evidence/#s02' | relative_url }}">S02</a>, <a href="{{ '/evidence/#s03' | relative_url }}">S03</a></p><p>Assessment: Directly documented by primary regulatory sources. The redacted public decision does not identify the provider or service by domain.</p></article>
    <article class="relationship-card"><h3><a href="{{ '/claims/#c02' | relative_url }}">C02 — Access-restriction wording correspondence</a></h3><p>Sources: <a href="{{ '/evidence/#s02' | relative_url }}">S02</a>, <a href="{{ '/evidence/#s14' | relative_url }}">S14</a></p><p>Assessment: Strong circumstantial correspondence as assessed by the investigator. The underlying comparison cannot be independently reproduced from the public release.</p></article>
    <article class="relationship-card"><h3><a href="{{ '/claims/#c03' | relative_url }}">C03 — Nameserver correspondence</a></h3><p>Sources: <a href="{{ '/evidence/#s02' | relative_url }}">S02</a>, <a href="{{ '/evidence/#s05' | relative_url }}">S05</a></p><p>Assessment: Corroborating technical correspondence. Shared DNS infrastructure does not establish ownership or operator identity.</p></article>
    <article class="relationship-card"><h3><a href="{{ '/claims/#c04' | relative_url }}">C04 — Combined circumstantial assessment</a></h3><p>Sources: <a href="{{ '/evidence/#s02' | relative_url }}">S02</a>, <a href="{{ '/evidence/#s05' | relative_url }}">S05</a>, <a href="{{ '/evidence/#s07' | relative_url }}">S07</a>, <a href="{{ '/evidence/#s14' | relative_url }}">S14</a></p><p>Assessment: High-confidence circumstantial assessment, not direct identification. The unreleased response capture limits independent reproduction.</p></article>
    <article class="relationship-card"><h3><a href="{{ '/claims/#c05' | relative_url }}">C05 — Public registration and DNS observations</a></h3><p>Sources: <a href="{{ '/evidence/#s05' | relative_url }}">S05</a>, <a href="{{ '/evidence/#s07' | relative_url }}">S07</a></p><p>Assessment: Directly observable within dated records. They do not reveal the website operator or a person's identity.</p></article>
    <article class="relationship-card"><h3><a href="{{ '/claims/#c06' | relative_url }}">C06 — Separate .com domain observations</a></h3><p>Sources: <a href="{{ '/evidence/#s06' | relative_url }}">S06</a>, <a href="{{ '/evidence/#s07' | relative_url }}">S07</a>, <a href="{{ '/evidence/#s12' | relative_url }}">S12</a></p><p>Assessment: Consistent with the available observations. No common ownership or continuing purpose is established.</p></article>
    <article class="relationship-card"><h3><a href="{{ '/claims/#c07' | relative_url }}">C07 — Archived policy statements</a></h3><p>Sources: <a href="{{ '/evidence/#s09' | relative_url }}">S09</a>, <a href="{{ '/evidence/#s10' | relative_url }}">S10</a></p><p>Assessment: Directly documented in historical snapshots. They do not prove current policy or enforcement.</p></article>
    <article class="relationship-card"><h3><a href="{{ '/claims/#c08' | relative_url }}">C08 — Automated SpiderFoot output</a></h3><p>Sources: <a href="{{ '/evidence/#s11' | relative_url }}">S11</a></p><p>Assessment: The export contains automated results, including active TCP scan module output. Automated results are not proof of ownership, vulnerability or wrongdoing.</p></article>
    <article class="relationship-card"><h3><a href="{{ '/claims/#c09' | relative_url }}">C09 — Operator identity not established</a></h3><p>Sources: S01–S14 and report release boundaries.</p><p>Assessment: Not established. Infrastructure, registration proxies and automated matches must not be used to infer an individual's identity.</p></article>
    <article class="relationship-card"><h3><a href="{{ '/claims/#c10' | relative_url }}">C10 — Common domain ownership not established</a></h3><p>Sources: <a href="{{ '/evidence/#s05' | relative_url }}">S05</a>, <a href="{{ '/evidence/#s06' | relative_url }}">S06</a>, <a href="{{ '/evidence/#s07' | relative_url }}">S07</a>, <a href="{{ '/evidence/#s12' | relative_url }}">S12</a></p><p>Assessment: Not established. Similar names or historical DNS overlap are insufficient to prove a relationship.</p></article>
  </div>
</div>

## Interpretation rules

- A link means “cited as relevant”, not “proves”.
- The confidence label applies to the exact proposition, not every linked source.
- Unreleased records are identified as such; this explorer does not make them publicly reproducible.
- No personal identity, private communications or targeting information is included.

See the [claim-to-evidence matrix]({{ '/claims/' | relative_url }}) and [public evidence register]({{ '/evidence/' | relative_url }}).
