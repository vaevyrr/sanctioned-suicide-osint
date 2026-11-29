---
layout: page
title: "Investigation Change Log"
description: "A public record of material report, evidence, methodology and website changes for SS-2026-001."
permalink: /changelog/
---

## Purpose

This log records material changes to the public investigation. It complements the Git commit history, which records repository changes at file level.

A website design change is not automatically a change to the investigation's findings. Only material changes to evidence, interpretation, confidence, corrections or publication scope should be recorded here.

## Public change log

| Date | Area | Change | Effect on conclusions |
|---|---|---|---|
| 29 November 2026 | Public report 1.0–1.3 | Published and subsequently revised the public-facing investigation report; the version history in the report records the material editions. | Current public edition is 1.3; see the report for the full version history. |
| 29 November 2026 | Evidence and methodology | Added the public evidence register, research boundaries, collection-method clarification and confidence terminology. | Makes source families and limitations easier to review. |
| 29 November 2026 | Public accountability | Added timeline, transparency, corrections, contact/right-of-reply, privacy, accessibility and security information. | Adds publication context and reader safeguards; no new attribution conclusion. |
| 29 November 2026 | Public research tools | Added a source directory, claim-to-evidence matrix, verification guide and this change log. | Improves traceability; does not introduce new underlying evidence. |
| 29 November 2026 | Report access | Added a print-friendly report access guide. | Provides a free browser-based route to save the report as PDF; no change to findings. |
| 29 November 2026 | Source-reference audit | Reconciled source IDs S01–S14 across the source directory, evidence register and report; documented the internal HTTP response evidence for C02/C04, separated tool/standards documentation from case evidence and linked S04 to Ofcom's dedicated outcome update. | Corrects source navigation and traceability; no change to the investigation's findings or confidence assessment. |
| 29 November 2026 | Claim matrix citation review | Removed the unrelated live-DNS reference from C03; the comparison now cites the Ofcom decision and the .net registry record. | Narrows the citation to sources directly relevant to the nameserver comparison. |
| 29 November 2026 | Public report 1.3 — HTTP wording reproducibility | Clarified that the 451 wording comparison relies on an investigator-held capture whose exact date, request path and response metadata are not included in the public release; distinguished it from the separate 403 Cloudflare challenge responses. | Makes a material public-verification limitation explicit; no new evidence or change to the stated attribution confidence. |

### Source-reference audit

The 29 November 2026 audit reconciled source IDs S01–S14 across the source directory, evidence register and both report copies. It also clarified that the distinctive 451 wording comparison relies on an investigator-held capture whose exact collection date, request path and response metadata are not included in the public release. The later live requests returned Cloudflare 403 challenge responses and did not reproduce that 451 wording. This is a material reproducibility limitation; it does not add evidence or change the stated confidence assessment.

| 29 November 2026 | Public accountability additions | Added investigation scope, reproducibility log, public evidence integrity manifest, reader safety guidance and a structured challenge-review process. | Improves transparency and reader safeguards; no new underlying evidence or attribution conclusion. |
| 29 November 2026 | Public identity riddle | Added a clearly separate, optional riddle referring only to the investigator's public creator identity. | Community side activity only; unrelated to the investigation's evidence and conclusions. |
| 29 November 2026 | Elarumi external reporting pack | Added media briefing, press release, journalist backgrounder, regulatory submission template, platform/provider notification template and community statement. | Communication materials only; no new evidence, regulator submission or platform action is implied. |

## How future entries will be handled

A material entry should state:

1. The date the change was made.
2. The affected report section, claim or evidence reference.
3. What changed and why.
4. The source or record supporting the change.
5. Whether the confidence assessment or overall conclusion changed.
6. The report version, where appropriate.

If a material error is found, the correction should be described plainly. The original repository history should remain available; changes should not be silently rewritten to make the record appear cleaner.

## Version and repository history

The public report's current edition is identified on the [report page]({{ '/report/' | relative_url }}). The [GitHub commit history](https://github.com/vaevyrr/sanctioned-suicide-osint/commits/main/) provides the underlying sequence of committed changes.

*Version history is not a victory lap. It is the audit trail—and unlike a vague “updated recently” label, it gives readers something concrete to check.*

For formal corrections, use the [corrections page]({{ '/corrections/' | relative_url }}).
