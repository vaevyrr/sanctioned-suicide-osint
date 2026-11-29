# Media Briefing — SS-2026-001

**Prepared by:** Elarumi  
**Date:** 29 November 2026  
**Public report:** Edition 1.3  
**Case:** SS-2026-001 — Sanctioned Suicide

## At a glance

Elarumi has published an independent open-source investigation examining publicly observable information concerning `sanctioned-suicide.net`, a separately assessed similar-domain lead (`sanctioned-suicide.com`), and public UK regulatory material concerning an online suicide discussion forum.

The report assesses a possible connection between `sanctioned-suicide.net` and the service described in a redacted Ofcom Confirmation Decision. The assessment is **high-confidence circumstantial attribution**. Ofcom's public decision does not name the domain, and the report does not claim that it does.

The investigation does not establish the identity of the website's operator or common ownership/control of the .net and .com domains.

## Why this matters

The work documents how publicly available technical records, archived material and regulatory publications can be compared—and why those sources must be interpreted cautiously. It also highlights the difference between a regulator's published findings about a redacted service and an independent researcher's attribution assessment.

## Main findings reported

- Public registration records reviewed on 28 November 2026 identified Cloudflare, Inc. as registrar for `sanctioned-suicide.net`.
- DNS observations showed Cloudflare nameservers and Cloudflare-associated edge addresses during the collection period. These do not identify the origin server, physical hosting location, registrant or operator.
- Limited live HTTP requests received Cloudflare Managed Challenge responses; no challenge was bypassed.
- Public archive records documented selected forum listing and policy pages from 2023–2026. Capture counts do not measure users, posts or actual activity.
- Ofcom's public Confirmation Decision dated 13 May 2026 concerns a redacted provider and service and imposed a £950,000 penalty for specified continuing non-compliance.
- The report identifies two circumstantial indicators relevant to the .net assessment: a wording comparison based on an investigator-held HTTP 451 capture, and a matching Cloudflare nameserver pair. The 451 capture's exact date, path and raw response metadata are not in the public release.
- The separate .com lead is not established as affiliated with the .net domain.

## Critical qualifications

1. **Ofcom did not publicly name the domain.** The relevant provider and domain identifiers are redacted in the public decision.
2. **Attribution is an independent assessment.** It is not a regulator's identification, court finding or legal determination.
3. **The 451 comparison has a reproducibility limitation.** It relies on investigator-held material whose exact collection metadata are not publicly available. Later 403 Cloudflare challenges are separate observations.
4. **No operator identity is established.** Technical infrastructure records do not identify a person.
5. **No .net/.com common ownership is established.**
6. **The investigation is not exclusively passive.** The reviewed SpiderFoot export includes output from an active TCP port-scan module; the later review conducted no further active port scanning.

## What Elarumi is asking of media

Journalists are welcome to scrutinise the public report, consult the cited primary sources, identify factual errors and request clarification. Please distinguish verified source statements from Elarumi's analysis, and do not describe the circumstantial assessment as an official Ofcom identification.

Elarumi does not ask journalists to visit the subject forum, reproduce harmful material, identify private individuals, or contact users or staff.

## Safety and editorial position

Elarumi does not endorse, promote, support, recommend or condone the website or suicide/self-harm content. The public report avoids graphic material, methods, instructions, individual user discussions and unnecessary personal identifiers. Some subject matter may be distressing.

## Primary links

- Public investigation: https://vaevyrr.github.io/sanctioned-suicide-osint/
- Public report: https://vaevyrr.github.io/sanctioned-suicide-osint/report/
- Sources: https://vaevyrr.github.io/sanctioned-suicide-osint/sources/
- Claim matrix: https://vaevyrr.github.io/sanctioned-suicide-osint/claims/
- Methodology: https://vaevyrr.github.io/sanctioned-suicide-osint/methodology/
- Scope: https://vaevyrr.github.io/sanctioned-suicide-osint/scope/
- Reproducibility: https://vaevyrr.github.io/sanctioned-suicide-osint/reproducibility/
- Corrections and contact: https://vaevyrr.github.io/sanctioned-suicide-osint/contact/

## Attribution

Please attribute the report to **Elarumi**, an independent publisher of the investigation. Do not describe Elarumi as an Ofcom representative, regulator, law-enforcement agency, or representative of the website.

*Evidence before assumptions. Verification before conclusions.*
