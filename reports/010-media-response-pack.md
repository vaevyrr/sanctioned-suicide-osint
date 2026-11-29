# Media Response Pack — SS-2026-001

**Prepared by:** Elarumi  
**Date:** 29 November 2026  
**Applies to:** Public Report 1.3  
**Status:** Journalist-response reference

## 1. Purpose

This document prepares Elarumi to respond consistently to questions from journalists and editors about SS-2026-001. It is a response guide, not a new evidence release and not a claim that any media organisation has accepted or acted on a submission.

The public report and its limitations remain the authoritative description of the investigation. If this guide and the report appear inconsistent, check the underlying source material and correct this guide rather than silently changing the evidence.

## 2. Short opening statement

> SS-2026-001 is an independent OSINT investigation by Elarumi into publicly observable information concerning sanctioned-suicide.net and public UK regulatory material about a separate, redacted online suicide discussion service. Elarumi assesses a high-confidence circumstantial connection based on multiple indicators. Ofcom's public decision does not name the domain, and our report clearly distinguishes regulator-published facts from our own analysis. The report also documents important reproducibility and attribution limitations.

## 3. Journalist Q&A

### What is SS-2026-001?

It is an independent investigation of public registration and DNS records, limited public HTTP observations, TLS and Certificate Transparency records, archived public pages, automated OSINT output and published Ofcom material. It also considers sanctioned-suicide.com as a separate similar-domain lead.

### What is the main finding?

Elarumi's assessment is that the available evidence supports a **high-confidence circumstantial connection** between sanctioned-suicide.net and the redacted service described in Ofcom's Confirmation Decision. This is an independent analytical assessment, not an explicit identification by Ofcom.

### Did Ofcom name sanctioned-suicide.net?

No. The public, non-confidential Ofcom decision redacts the provider and service identifiers. Do not say or imply that Ofcom publicly named this domain.

### What supports the circumstantial assessment?

The report discusses two principal indicators:
- A wording comparison between wording described in Ofcom's decision and an investigator-held HTTP 451 capture attributed to the .net domain.
- A Cloudflare nameserver pair described in the Ofcom decision that matches the pair observed for the .net domain.

These indicators are considered together. Neither should be presented as conclusive proof on its own. The nameserver pair is shared infrastructure and does not identify an owner or operator.

### Can readers independently reproduce the HTTP 451 comparison?

Not fully from the current public release. The investigator-held capture's exact collection date, request path, raw response metadata and complete capture are not publicly available. Later live requests received Cloudflare 403 Managed Challenge responses; those are separate observations and did not reproduce the 451 page. This is a material reproducibility limitation and must be disclosed when discussing the attribution.

### Why publish an assessment if part of the evidence is not reproducible?

The report separates public source material from investigator-held observations and states the limits of each. The 451 comparison is not represented as independently reproducible from the public release. Readers and journalists should weigh it accordingly and can scrutinise the other cited material independently.

### Does the investigation identify the website operator?

No. The public technical records reviewed do not establish the identity of the registrant, operator, administrator or any private individual. Elarumi is not making an allegation against a named person.

### Are sanctioned-suicide.net and sanctioned-suicide.com connected?

That has not been established. The .com domain is treated as a separate lead. Similar names or isolated technical observations do not prove common ownership, control or affiliation.

### Does Cloudflare host or operate the website?

The report records Cloudflare registrar, nameserver and edge-network observations for the .net domain. Those observations do not establish the origin hosting provider, physical server location, registrant or operator. Mention of an infrastructure provider is not an allegation that it controls or endorses the site's content.

### What did Ofcom decide?

The public Ofcom Confirmation Decision dated 13 May 2026 concerns a provider and service whose identifiers are redacted in the non-confidential version. It imposed a £950,000 penalty for specified continuing non-compliance. Ofcom's later public update dated 20 July 2026 described access restrictions affecting the vast majority of UK users, subject to limited exceptions, and further enforcement context. Refer journalists to the original Ofcom documents; do not extend their findings to a domain they do not publicly identify.

### Was the investigation entirely passive?

No. The report expressly states that the reviewed SpiderFoot export includes output from an active TCP port-scan module. The later review conducted no further active port scanning. Do not describe the entire investigation as exclusively passive.

### Did Elarumi bypass access restrictions or interact with users?

The report states that no Cloudflare challenge was bypassed. It records limited requests to public endpoints and says the investigation did not access private accounts or messages, contact forum users, or attempt to identify anonymous members. Do not claim that no technical requests were made.

### Does the report prove illegal conduct or liability?

No. It is not a court judgment, regulatory finding about the identified domain, legal opinion, forensic certification or determination of criminal or civil liability. It presents observations, third-party source statements and an explicitly qualified analytical assessment.

### Why is this a public-interest issue?

The work examines online safety, public regulatory records and how technical indicators can be interpreted responsibly. It also illustrates why redacted regulatory material must not be presented as if it directly identifies a particular service.

### What would change the assessment?

New, reliable and independently verifiable evidence could strengthen, weaken or overturn it. Examples include primary records that directly establish or contradict the proposed connection, reproducible captures with complete metadata, or a correction to a source relied upon. Elarumi should document any reassessment and publish material corrections transparently.

### Will Elarumi provide unpublished evidence?

Requests will be considered individually. No promise of disclosure is made. Before sharing anything, assess authenticity, relevance, privacy, safety, legal restrictions and whether redaction is needed. Do not send private personal data, private communications, credentials, individual user discussions or unnecessary infrastructure details. Where appropriate, offer public source references or a carefully redacted excerpt instead.

### Is Elarumi affiliated with Ofcom, law enforcement or the website?

No. Elarumi is the independent publisher of this investigation and does not represent Ofcom, law enforcement, the website, its users, administrators or infrastructure providers.

## 4. Evidence map for interviews

Use the report's source IDs rather than relying on memory or paraphrase:

| Topic | Public source reference | What it supports | What it does not establish |
|---|---|---|---|
| Ofcom investigation and updates | S01, S04 | Public regulatory chronology and later update | The identity of the redacted provider or domain |
| Ofcom Confirmation Decision | S02 | Regulator's published findings and technical description | Explicit identification of sanctioned-suicide.net |
| Penalty announcement | S03 | Ofcom's public penalty summary | Liability of an independently assessed domain or infrastructure provider |
| .net registration | S05 | Registry data and registrar recorded at collection | Registrant or operator identity |
| DNS observations | S07 | Point-in-time DNS responses and nameserver observations | Origin server, physical hosting, ownership or control |
| TLS / Certificate Transparency | S08 | Certificate and hostname observations | Identity or control of a person |
| Public archives | S09, S10 | Selected historical snapshots and policy text | Continuous availability, user counts or actual enforcement |
| SpiderFoot export | S11 | Automated leads and recorded scan output | Independent proof; export includes active TCP port-scan module output |
| Historical PassiveDNS | S12 | Third-party historical DNS observations | Ownership, purpose or affiliation |
| Integrity records | S13 | File-integrity comparisons | Truth of a claim or authenticity of the original source |
| Investigator-held HTTP records | S14 | Internal observations described in the report | Independent reproduction of the 451 comparison from the public release |

For full context, use the public [evidence register](https://vaevyrr.github.io/sanctioned-suicide-osint/evidence/), [source directory](https://vaevyrr.github.io/sanctioned-suicide-osint/sources/) and [claim matrix](https://vaevyrr.github.io/sanctioned-suicide-osint/claims/).

## 5. Safe interview protocol

Before an interview:
1. Confirm the journalist's name, outlet, role and contact details using a reliable channel.
2. Ask what topics they want to cover, their deadline and whether the conversation is on the record.
3. Clarify any proposed ground rules before sharing information. Do not assume a conversation is off the record.
4. Have the current Public Report 1.3, media briefing and source register available.
5. Keep answers within the published evidence and clearly label analysis as analysis.

During an interview:
- Separate direct observations, third-party statements and Elarumi's inferences.
- Say "the public Ofcom decision does not name the domain" whenever the distinction is relevant.
- Disclose the 451 reproducibility limitation when discussing attribution.
- Do not speculate about private identities, motives, ownership or operator location.
- Do not direct journalists to visit the subject forum or reproduce harmful material.
- If unsure, say so and offer to check the source rather than guessing.

After an interview:
- Record the date, journalist, outlet, topics, materials shared and any agreed next steps.
- Correct factual errors promptly and in writing, with precise source references.
- Do not demand editorial approval or imply a right to pre-publication control.
- Preserve relevant correspondence securely and limit access to people who need it.

## 6. Handling requests for additional material

Use this decision sequence:
1. **Identify the request:** What exact claim or source does the journalist want to verify?
2. **Check release status:** Is the material already public, investigator-held, third-party licensed or private?
3. **Assess risk:** Could disclosure expose personal information, vulnerable people, credentials, private communications or sensitive infrastructure?
4. **Choose the least risky useful response:** Provide a public citation, explanation, redacted excerpt or a supervised review where appropriate.
5. **Record the decision:** Note what was shared, with whom, when and under what agreed handling conditions.

Do not share an entire working directory or raw export simply because it is requested. Do not alter source files to make them appear more conclusive. Preserve originals and document any redaction or derivative copy.

## 7. Corrections and contradictory evidence

If a journalist or reader identifies a possible error:
- Ask for the exact sentence, source and reason for the challenge.
- Preserve the challenge and supporting material.
- Recheck the relevant source and claim-to-evidence mapping.
- Distinguish a factual correction from a difference of interpretation.
- Update the corrections page and report changelog where warranted.
- State what changed, why it changed and whether the overall assessment was affected.

A correction must not be delayed merely because it weakens the central assessment. Equally, a challenge should not be accepted without checking its evidence.

## 8. Public links

- [Investigation homepage](https://vaevyrr.github.io/sanctioned-suicide-osint/)
- [Public report — Edition 1.3](https://vaevyrr.github.io/sanctioned-suicide-osint/report/)
- [Media briefing](https://github.com/vaevyrr/sanctioned-suicide-osint/blob/main/reports/004-media-briefing.md)
- [Journalist backgrounder](https://github.com/vaevyrr/sanctioned-suicide-osint/blob/main/reports/006-journalist-backgrounder.md)
- [Evidence register](https://vaevyrr.github.io/sanctioned-suicide-osint/evidence/)
- [Source directory](https://vaevyrr.github.io/sanctioned-suicide-osint/sources/)
- [Claim matrix](https://vaevyrr.github.io/sanctioned-suicide-osint/claims/)
- [Methodology](https://vaevyrr.github.io/sanctioned-suicide-osint/methodology/)
- [Reproducibility note](https://vaevyrr.github.io/sanctioned-suicide-osint/reproducibility/)
- [Corrections and contact](https://vaevyrr.github.io/sanctioned-suicide-osint/contact/)

## 9. Media submission record

Use this section as an internal tracking aid. Fill in only details confirmed by the sender; do not treat a sent message as an acknowledgement or editorial interest.

| Outlet | Submission date | Contact route | Acknowledgement | Follow-up |
|---|---|---|---|---|
| The Guardian | 29 November 2026 | Submitted by Elarumi; retain original confirmation if available | Pending / record only if received | Review after 5–7 working days |
| BBC News | 29 November 2026 | Submitted by Elarumi; retain original confirmation if available | Pending / record only if received | Review after 5–7 working days |
| Channel 4 News | 29 November 2026 | Submitted by Elarumi; retain original confirmation if available | Pending / record only if received | Review after 5–7 working days |

*Submission does not mean a newsroom has accepted, reviewed or acted on the material.*

---

**Editorial principle:** Be precise, transparent and willing to revise. Evidence before assumptions. Verification before conclusions.
