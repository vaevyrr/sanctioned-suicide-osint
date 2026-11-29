---
layout: page
title: "Methodology and Research Boundaries"
description: "Collection methods, evidence verification standards, attribution limitations and safety boundaries for the Elarumi SS-2026-001 OSINT investigation."
permalink: /methodology/
---

## Research approach

This investigation is public-source OSINT using passive research and limited direct, low-impact technical requests. It is not exclusively passive collection.

Methods included:

- Public DNS, WHOIS and RDAP lookups.
- Public TLS certificate inspection and Certificate Transparency searches.
- Limited requests to conventional public website paths.
- Internet Archive CDX metadata and archived public pages.
- Review of archived public policies and published Ofcom material.
- Review and interpretation of an existing SpiderFoot export.
- Review of historical DNS data supplied through a passive DNS source.

Collection timestamps and SHA-256 hashes were recorded in the underlying case materials.

## Evidence handling

The investigation distinguishes four evidence labels:

- **Observed:** directly present in a collected record, response or source.
- **Corroborated:** independently confirmed by a separate reliable source.
- **Unverified lead:** an automated or third-party association requiring independent confirmation.
- **Interpretation:** a cautious explanation of what an observation may indicate and what it does not establish.

Automated OSINT output is treated as a lead, not proof. Confidence ratings apply only to the specific proposition they accompany; they must not be transferred to adjacent claims.

## Technical and attribution limits

- Cloudflare edge addresses do not identify an origin server or physical hosting location.
- Shared nameservers and infrastructure are not, by themselves, proof of common ownership or control.
- TLS certificates establish certificate and hostname information, not the identity of an operator.
- Archive capture counts are not measurements of users, posts, messages or actual activity.
- Similar domain names and automated account matches do not establish affiliation.
- Redacted regulatory records must not be represented as explicitly naming a domain that the published decision does not identify.

## Safety boundaries

The investigation did not:

- bypass Cloudflare challenges, geoblocks, authentication or other access restrictions;
- exploit vulnerabilities or conduct penetration testing;
- access private accounts, private messages or restricted content;
- attempt to identify anonymous forum members;
- contact forum users or engage with vulnerable people;
- reproduce individual suicide-related discussions or harmful instructions; or
- infer an individual's identity from technical infrastructure.

The reviewed SpiderFoot export contains results attributed to an active TCP port-scan module. These are existing automated scan outputs in the export; no additional active port scanning was performed during the later review.

## Research purpose and non-endorsement

Elarumi does **not** endorse, promote, support, recommend or condone the website, its content, activities or any intention to encourage, facilitate, normalise or glorify suicide or self-harm.

This research is intended to help identify, document and understand potentially harmful behaviour and online-safety risks using publicly available information. It is not intended to encourage vigilantism, harassment, doxxing, unauthorised access or interference with services.

For the full findings, source register, confidence assessments and detailed limitations, read the [full investigation report]({{ '/report/' | relative_url }}).
