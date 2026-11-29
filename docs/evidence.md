---
layout: page
title: "Public Evidence Register"
description: "A public index of source families, collection dates, evidential status and limitations for case SS-2026-001."
permalink: /evidence/
---

## Scope and release boundary

This register summarises the principal source families used in the public investigation. It is not a download directory for the internal case file. A source being listed here does not mean that every raw export, request transcript or working file is publicly released.

<div markdown="1" class="table-explorer" data-table-explorer="evidence">

<label class="explorer-search">Filter evidence records
<input type="search" data-table-filter placeholder="Search IDs, source types, dates or limitations…" autocomplete="off"></label>
<p class="explorer-status" role="status" aria-live="polite">14 public source-family records.</p>

| ID | Source family | Public locator | Date relevant to report | Status and limitation |
|---|---|---|---|---|
| S01 | Ofcom investigation case page and updates | [Ofcom case page](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/investigation-into-an-online-suicide-discussion-forum-and-its-compliance-with-duties-to-protect-its-users-from-illegal-content) | Case opened 9 April 2025; update 20 July 2026 | Primary regulatory source; provider and forum identifiers are withheld. |
| S02 | Ofcom Confirmation Decision | [Decision PDF](https://www.ofcom.org.uk/siteassets/resources/documents/enforcement/2026/confirmation-decision-investigation-into-an-online-suicide-discussion-forum.pdf?v=418261) | Decision 13 May 2026; non-confidential publication 22 May 2026 | Primary source; redactions prevent direct public identification. |
| S03 | Ofcom penalty announcement | [Ofcom announcement](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/ofcom-fines-online-suicide-forum-950000) | 13 May 2026 | Primary regulator summary; the forum/provider is not named. |
| S04 | Ofcom access-restriction and penalty update | [Ofcom update on the investigation and enforcement powers](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/online-suicide-forum-investigation-and-review-of-enforcement-powers) | 20 July 2026 (page updated 17 August 2026) | Primary update; describes restrictions for the vast majority of UK users, subject to limited exceptions. |
| S05 | `sanctioned-suicide.net` registration record | [Verisign .net RDAP](https://rdap.verisign.com/net/v1/domain/sanctioned-suicide.net) | Collected 28 November 2026 | Registry record; registrar is not necessarily registrant or operator. |
| S06 | `sanctioned-suicide.com` registration record | [Verisign .com RDAP](https://rdap.verisign.com/com/v1/domain/sanctioned-suicide.com) | Collected 29 November 2026 | Registry record; does not establish common ownership with the .net domain. |
| S07 | Live DNS observations | Resolver queries recorded in case collection logs | 28–29 November 2026 | Point-in-time results; resolver, TTL and response differences matter. |
| S08 | TLS and Certificate Transparency | [Cert Spotter](https://sslmate.com/certspotter/) and public CT records | Certificate validity recorded as 22 November 2026–20 February 2027 | Certificate correspondence does not identify an operator. |
| S09 | Internet Archive captures and CDX metadata | [Internet Archive](https://web.archive.org/) and [CDX documentation](https://github.com/internetarchive/wayback/tree/master/wayback-cdx-server) | Captures reviewed from 2023–2026 | Archive frequency is not a measure of users or activity. |
| S10 | Archived policy and contact pages | Internet Archive captures | 26 January 2023; Cookie page 10 February 2023 | Historical snapshots, not proof of current policy or enforcement. |
| S11 | SpiderFoot export | Raw CSV is not publicly released; interpretation appears in the report | Scan 28 November 2026, 17:40:58–18:01:58 UTC | 511 rows; SHA-256: `a57c1ded2813fd42fee56147ecf563f0f5a384049a1471572d1c216b7d71ba9b`. Includes active TCP port-scan module output. |
| S12 | Historical DNS export | VuiZ / Mnemonic PassiveDNS dataset retained in case evidence | Observations reported 22 March 2019–4 January 2024 | Third-party dataset; full export and query locator are not public. |
| S13 | Case integrity records | Internal case manifest and detached SHA-256 records | Final checks 29 November 2026 | Hashes support integrity comparison, not truth or source authenticity. |
| S14 | Internal HTTP response and page-text observations | Investigator-held request/response records discussed in report Sections 4.2 and 7 | Exact date of the 451 wording capture is not stated in the public edition; separate live 403 challenge requests occurred during 28–29 November 2026 | Raw records are not publicly released. The public report does not provide the exact 451 request path or response metadata, so that comparison cannot be independently reproduced from the public release. Cloudflare 403 challenges establish only what the edge returned. |

</div>

## Evidence labels

- **Verified observation:** directly present in a preserved source or recorded output.
- **Corroborated:** supported by a separate source or independent comparison.
- **Strong circumstantial evidence:** multiple distinctive indicators support a connection, but a direct identification or complete chain is absent.
- **Consistent with:** observations fit an explanation but alternatives remain.
- **Unverified lead:** an automated or third-party association requiring independent confirmation.
- **Not established:** the available evidence does not support a reliable conclusion.

## What is not publicly released

The original SpiderFoot CSV, complete internal case directory, raw resolver transcripts, full HTTP/TLS collection files, unfiltered request/response material, all Wayback CDX outputs, complete historical DNS vendor export, internal working notes and intermediate scripts are not published here.

The report intentionally excludes personal identifiers, private communications, individual forum discussions, an archived cryptocurrency address and unnecessary infrastructure detail. Do not use this register to identify, contact or target individuals.

For detailed interpretation and the full source discussion, see the [investigation report]({{ '/report/' | relative_url }}) and [methodology]({{ '/methodology/' | relative_url }}).
