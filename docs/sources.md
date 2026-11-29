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
| S01 / S04 | [Ofcom investigation case page](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/investigation-into-an-online-suicide-discussion-forum-and-its-compliance-with-duties-to-protect-its-users-from-illegal-content) | Public regulatory chronology and updates | The public record redacts provider and service identifiers. |
| S02 | [Ofcom Confirmation Decision, 13 May 2026 (PDF)](https://www.ofcom.org.uk/siteassets/resources/documents/enforcement/2026/confirmation-decision-investigation-into-an-online-suicide-discussion-forum.pdf?v=418261) | Primary regulatory decision and technical wording | The non-confidential decision does not explicitly name either domain assessed here. |
| S03 | [Ofcom penalty announcement](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/ofcom-fines-online-suicide-forum-950000) | Regulator's public summary of the penalty | A summary is not a substitute for the decision itself. |

## Domain and technical reference sources

| Reference | Source | Use | Limitation |
|---|---|---|---|
| S05 | [Verisign .net RDAP](https://rdap.verisign.com/net/v1/domain/sanctioned-suicide.net) | Public registry response for the .net domain | Registry data does not identify the operator. |
| S06 | [Verisign .com RDAP](https://rdap.verisign.com/com/v1/domain/sanctioned-suicide.com) | Public registry response for the separate .com lead | Similarity of names does not establish common ownership. |
| S08 | [SSLMate Cert Spotter](https://sslmate.com/certspotter/) | Certificate Transparency reference | Certificate records do not identify the person operating a service. |
| S07 | [DNS over HTTPS documentation — Google](https://developers.google.com/speed/public-dns/docs/doh) | Resolver/query reference | DNS answers are time-sensitive and resolver-dependent. |

## Archive and research references

| Reference | Source | Use | Limitation |
|---|---|---|---|
| S09 / S10 | [Internet Archive](https://web.archive.org/) | Historical public captures | A capture is a snapshot, not proof of continuous availability or enforcement. |
| S09 | [Wayback CDX Server documentation](https://github.com/internetarchive/wayback/tree/master/wayback-cdx-server) | Explains archive index metadata | CDX counts are not audience or activity metrics. |
| S11 | [SpiderFoot project documentation](https://github.com/smicallef/spiderfoot) | Context for the automated OSINT tool referenced in the report | Automated output is a lead, not independent proof. |
| S12 | Historical DNS export supplied through VuiZ / Mnemonic PassiveDNS | Internal historical DNS observations for the separate .com domain, reported in the case materials | The vendor export and exact query locator are not publicly released. The report records the observation period (22 March 2019–4 January 2024); readers cannot independently retrieve the underlying dataset from this directory. It does not establish ownership or purpose. |
| S13 | [SHA-256 — NIST FIPS 180-4](https://csrc.nist.gov/pubs/fips/180-4/upd1/final) | Hash/integrity terminology | A matching hash supports file-integrity comparison; it does not prove a claim is true. |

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
