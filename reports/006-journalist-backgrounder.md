# Journalist Backgrounder — SS-2026-001

**Publisher:** Elarumi  
**Report edition:** Public Report 1.3  
**Date:** 29 November 2026

## What is this investigation?

SS-2026-001 is an independent open-source investigation of publicly observable information concerning `sanctioned-suicide.net` and a separately assessed similar-domain lead, `sanctioned-suicide.com`. It also reviews public Ofcom material concerning a redacted online suicide discussion service.

## What is the central assessment?

Elarumi assesses that the available evidence supports a high-confidence circumstantial connection between `sanctioned-suicide.net` and the redacted service described in Ofcom's Confirmation Decision. This is Elarumi's analytical assessment. The public Ofcom decision does not name the domain.

## What does the investigation not establish?

- The identity of the website operator or any private individual.
- That Ofcom explicitly identified `sanctioned-suicide.net`.
- That `sanctioned-suicide.net` and `sanctioned-suicide.com` share ownership or control.
- That a registrar, DNS provider, CDN or other infrastructure company is responsible for the website's content.
- Criminality, civil liability or a legal conclusion.

## Key source distinction

The Ofcom Confirmation Decision dated 13 May 2026 is a public, non-confidential decision with provider and domain identifiers redacted. The Ofcom update dated 20 July 2026 provides later public context. Neither should be presented as an unredacted identification of the domain assessed in this report.

## The 451 wording comparison

The report records that wording described in Ofcom's decision was observed on `sanctioned-suicide.net`. The investigator-held capture supporting that comparison is not fully disclosed: its exact date, request path, raw response metadata and complete capture are absent from the public release. Later live requests received Cloudflare 403 challenges and did not reproduce the 451 page. This is a material reproducibility limitation and should be included in any coverage discussing attribution.

## Why the nameserver match is not proof by itself

The public Ofcom decision describes a Cloudflare nameserver pair using the names Zara and Louis. The pair observed for the .net domain matched those nameservers. Cloudflare nameservers are shared infrastructure; a match is corroborative context, not proof of common ownership or identity.

## Methodology in brief

The investigation reviewed public RDAP/WHOIS, DNS, TLS and Certificate Transparency records, public HTTP responses, Internet Archive material, Ofcom publications, a SpiderFoot export and historical passive-DNS data. Automated tool output was treated as leads rather than proof. The public methodology records that the SpiderFoot export includes output from an active TCP port-scan module; later review did not conduct further active port scanning.

## Interview / clarification topics

A journalist may wish to ask Elarumi:

1. What exact proposition is being assessed as high-confidence circumstantial attribution?
2. Which parts of the assessment can be reproduced from public materials?
3. What metadata would be needed to make the 451 comparison independently reproducible?
4. Which alternative explanations remain possible?
5. What would cause the assessment to be revised or withdrawn?
6. How are corrections and contradictory evidence reviewed?
7. Why is the .com lead treated separately?

Elarumi should answer by reference to the published source IDs and report limitations, not by speculating about private identities or undisclosed operators.

## Interview safeguards

No interview should require a journalist to visit the subject forum, view harmful content, contact users, identify private individuals or attempt technical access. Requests for comment should use the public contact route.

## Publication links

- Report: https://vaevyrr.github.io/sanctioned-suicide-osint/report/
- Sources: https://vaevyrr.github.io/sanctioned-suicide-osint/sources/
- Claims: https://vaevyrr.github.io/sanctioned-suicide-osint/claims/
- Methodology: https://vaevyrr.github.io/sanctioned-suicide-osint/methodology/
- Corrections/contact: https://vaevyrr.github.io/sanctioned-suicide-osint/contact/
