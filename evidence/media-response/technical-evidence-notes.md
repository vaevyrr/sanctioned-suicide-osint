# Technical Evidence Notes — SS-2026-001

This note explains the public technical observations and their limits for media review. The [full public report, Edition 1.3](https://vaevyrr.github.io/sanctioned-suicide-osint/report/) remains the detailed account.

## Domain registration — S05 and S06

The report records public RDAP responses reviewed on 28 November 2026 for sanctioned-suicide.net and 29 November 2026 for the separate .com lead.

- A registrar field identifies the registrar recorded by the registry; it does not identify the registrant or website operator.
- Privacy-redacted registration data must not be reverse-inferred into a person's identity.
- Similar domain names do not prove common ownership, control or affiliation.

## DNS and network observations — S07

The report describes Cloudflare nameserver and edge-address observations for the .net domain during the collection period.

These observations do not identify:
- the origin server;
- the physical hosting location;
- the domain registrant;
- the website operator; or
- who controls or is responsible for the site's content.

DNS responses are point-in-time observations and may vary by resolver, location and time. Raw resolver transcripts are not included in the public release.

## HTTP observations — S14

Limited live requests to public endpoints received Cloudflare 403 Managed Challenge responses. No challenge was bypassed.

The report separately describes an investigator-held HTTP 451 wording capture used in the circumstantial comparison with Ofcom's decision. The public release does not include its exact capture date, request path, raw response metadata or complete capture. Later 403 challenge responses are separate observations and did not reproduce the 451 page.

**This is a material reproducibility limitation.** Do not suggest that the 451 comparison can be independently repeated from the current public materials.

## TLS and Certificate Transparency — S08

The report records a live TLS certificate and a corresponding public precertificate record. This supports certificate/hostname observations only. A certificate does not establish who operates a website or controls its content.

## Internet Archive — S09 and S10

Archived pages are historical snapshots. They may help establish that particular public pages were captured at particular times. They do not establish continuous availability, actual user activity, current policy or effective moderation.

Archive capture counts must not be presented as counts of users, posts or visits.

## SpiderFoot — S11

The reviewed export contains automated observations from multiple modules and includes output from an active TCP port-scan module. The raw CSV is not publicly released. The later review conducted no further active port scanning.

Do not describe the overall investigation as exclusively passive. Automated results require interpretation and corroboration; they are not proof of ownership, vulnerability or wrongdoing.

## Historical PassiveDNS — S12

The report references a third-party historical DNS dataset. The full export and exact query locator are not public. Historical DNS observations do not establish who owned or operated a domain, its purpose at every point in time, or an affiliation between the two domains.

## Integrity records — S13

A cryptographic hash can help determine whether a file matches a previously recorded byte sequence. It does not prove that the file is accurate, complete, authentic or truthful.

## Overall inference boundary

The report's central conclusion is an independent **high-confidence circumstantial assessment** based on multiple indicators, one of which has a significant public reproducibility limitation. It is not a direct identification by Ofcom. The identity of the operator and any .net/.com common ownership remain unestablished.
