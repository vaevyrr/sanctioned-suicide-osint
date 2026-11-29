---
layout: page
title: "Public Source Directory"
description: "A navigable directory of primary regulatory records, public domain data, archived material and technical reference sources used in SS-2026-001."
permalink: /sources/
---

## Purpose

This directory points readers to the public source families used in the investigation. It complements the [public evidence register]({{ '/evidence/' | relative_url }}), which records how each source was used and its limitations.

A link is not an endorsement. A source may contain distressing subject matter; this directory does not require readers to visit the subject website.

## Regulatory and legal records

| Reference | Source | Use in this investigation | Important limitation |
|---|---|---|---|
| S01 | [Ofcom investigation case page](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/investigation-into-an-online-suicide-discussion-forum-and-its-compliance-with-duties-to-protect-its-users-from-illegal-content) | Regulatory chronology and case updates | The public record redacts provider and service identifiers. |
| S02 | [Ofcom Confirmation Decision, 13 May 2026 (PDF)](https://www.ofcom.org.uk/siteassets/resources/documents/enforcement/2026/confirmation-decision-investigation-into-an-online-suicide-discussion-forum.pdf?v=418261) | Primary regulatory decision and technical wording | The non-confidential decision does not explicitly name either domain assessed here. |
| S03 | [Ofcom penalty announcement](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/ofcom-fines-online-suicide-forum-950000) | Regulator's public summary of the penalty | A summary is not a substitute for the decision itself. |
| S04 | [Ofcom update on the investigation and enforcement powers, 20 July 2026](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/online-suicide-forum-investigation-and-review-of-enforcement-powers) | Later outcome, UK access restrictions and unpaid-penalty update | The update still does not identify the provider or domain. |

## Domain and technical observations

| Reference | Source | Use | Limitation |
|---|---|---|---|
| S05 | [Verisign .net RDAP](https://rdap.verisign.com/net/v1/domain/sanctioned-suicide.net) | Public registry response for the .net domain | Registry data does not identify the operator. |
| S06 | [Verisign .com RDAP](https://rdap.verisign.com/com/v1/domain/sanctioned-suicide.com) | Public registry response for the separate .com lead | Similarity of names does not establish common ownership. |
| S07 | Live DNS observations recorded in the case collection logs | Point-in-time resolver observations for the .net and .com assessments | Exact query transcripts are retained in the internal evidence set; DNS answers vary by resolver and time. |
| S08 | Live endpoint TLS inspection and public Certificate Transparency records; [Cert Spotter](https://sslmate.com/certspotter/) | Certificate and hostname correspondence | Certificate records do not identify a person operating a service. |

## Archive and investigation records

| Reference | Source | Use | Limitation |
|---|---|---|---|
| S09 | [Internet Archive](https://web.archive.org/) and [Wayback CDX Server documentation](https://github.com/internetarchive/wayback/tree/master/wayback-cdx-server) | Historical public captures and archive-index metadata | A capture is a snapshot, not proof of continuous availability or enforcement. CDX counts are not audience or activity metrics. |
| S10 | Archived Terms, Privacy, Cookie and Contact page captures retrieved through the Internet Archive | Historical policy statements reviewed in the report | The exact captures are historical snapshots, not proof of current policy or enforcement. |
| S11 | SpiderFoot CSV export retained in the case evidence; interpretation in [the public export guide](https://github.com/vaevyrr/sanctioned-suicide-osint/blob/main/evidence/spiderfoot-export-guide.md) | 511-row automated OSINT export reviewed in the investigation | The raw CSV is not publicly released. The export includes active TCP port-scan module output; automated results are not independent proof. |
| S12 | Historical DNS export supplied through VuiZ / Mnemonic PassiveDNS | Historical DNS observations for the separate .com domain | The vendor export and exact query locator are not publicly released. The report records the observation period (22 March 2019–4 January 2024); it does not establish ownership or purpose. |
| S13 | Internal case manifest and detached SHA-256 integrity records | File-integrity comparisons for retained case materials | The manifest and complete internal evidence set are not publicly released. Hashes do not prove a claim is true or a source authentic. |
| S14 | Internal HTTP response and page-text observations described in report Sections 4.2 and 7 | Investigator-held request/response records, including a reported 451 wording observation and separate later Cloudflare challenge responses | The raw files are not public. The report does not provide the exact capture date, requested path or response metadata for the 451 observation, so readers cannot reproduce that comparison from the public release. The later 403 challenges do not reproduce the 451 wording. No origin-server or operator identity is established. |

## Technical reference documentation (not case evidence)

These pages explain tools, protocols or standards used during research. They are not themselves evidence that a case-specific observation occurred.

- [Google Public DNS over HTTPS documentation](https://developers.google.com/speed/public-dns/docs/doh) — resolver and query protocol reference.
- [SpiderFoot project documentation](https://github.com/smicallef/spiderfoot) — context for the automated OSINT tool.
- [NIST FIPS 180-4: Secure Hash Standard](https://csrc.nist.gov/pubs/fips/180-4/upd1/final) — SHA-256 and file-integrity terminology.

## Source handling

- Prefer the primary regulator or registry record over a secondary summary.
- Record the access date and preserve a local copy or reference where lawful and appropriate.
- Distinguish the date a source was published from the date it was collected.
- If a source changes or disappears, record that fact rather than silently replacing it.
- Do not publish personal data, private communications or material that creates avoidable safety risks.

## A note on citations

A citation is a trail for readers to follow, not a magic wand that turns an inference into a fact. If a source does not establish a claim, the wording must say so.

*The internet has plenty of confident statements. This project is trying to provide the receipts—and label the ones that are still only receipts for a hypothesis.*

See the [claim-to-evidence matrix]({{ '/claims/' | relative_url }}), [verification guide]({{ '/verification/' | relative_url }}) and [full report]({{ '/report/' | relative_url }}).
