---
layout: page
title: "Full Investigation Report"
description: "The complete public edition 1.2 report for case SS-2026-001, with evidence, sources, methodology, confidence assessments and limitations."
permalink: /report/
---

## Public Open-Source Investigation Report

## Case SS-2026-001 --- Sanctioned Suicide

**Prepared by:** Elarumi\
**Report date:** 29 November 2026\
**Subject of research:** Publicly observable information concerning
`sanctioned-suicide.net` and a separately assessed similar-domain lead,
`sanctioned-suicide.com`\
**Research type:** Open-source intelligence (OSINT), passive technical
observation, public archive review and review of published regulatory
material\
**Publication status:** Public-facing research report

> [!CAUTION]
> **🔴 IMPORTANT NOTICE — ELARAMI DOES NOT ENDORSE THIS WEBSITE**
>
> Elarumi does **not** endorse, promote, support, recommend, or condone Sanctioned Suicide, its content, activities, or any intention to encourage, facilitate, normalise, or glorify suicide or self-harm. This document is an independent public-interest investigation, not an advertisement, recommendation, invitation, or direction to visit or participate in the website. Please do not use this report to harass, threaten, identify, or contact individual users or staff.

------------------------------------------------------------------------

> **Important safety notice**
>
> This report concerns a website whose subject matter includes suicide
> and self-harm. It does not reproduce graphic material, methods,
> instructions, or individual user discussions. Some readers may find
> the subject matter distressing. Please prioritise your wellbeing and
> use the support resources near the end of this report if you need
> help.

## 1. Disclaimer, purpose and position

**Elarumi does not endorse, promote, support, recommend, or condone
Sanctioned Suicide, its content, its activities, or any intention to
encourage, facilitate, normalise or glorify suicide or self-harm.** This
report is published for public-interest research, online-safety
awareness and documentation of publicly available evidence. It is not
promotional material and should not be interpreted as directing readers
to participate in, access, or engage with the website.

Elarumi is not affiliated with, sponsored by, or acting on behalf of the
website, its administrators, its users, its hosting or infrastructure
providers, or Ofcom. Mention of a company, service, platform, domain, or
technical provider is not an endorsement or an allegation of wrongdoing
by that entity.

This is an independent OSINT assessment. It is not a court judgment,
regulatory finding, legal opinion, forensic certification, or
determination of criminal or civil liability. The report distinguishes
direct observations, statements made by third-party sources, and
analytical assessments. Circumstantial attribution is expressly labelled
as such.

The report is not intended to identify, expose, contact, harass,
threaten, or encourage action against individual users, moderators,
administrators, registrants, or other private persons. No private
account access, private-message collection, or attempt to identify
anonymous forum members was undertaken. Personal details and unnecessary
identifiers have been excluded from this public edition.

## 2. Executive summary

This investigation examined publicly observable information concerning
`sanctioned-suicide.net`, including domain registration data, DNS and
network observations, TLS certificates, Certificate Transparency
records, archived public pages and policies, and public regulatory
material published by the UK's Office of Communications (Ofcom).

The investigation also reviewed a similar-domain lead,
`sanctioned-suicide.com`, after it appeared in an automated OSINT
export. The available evidence does **not** establish that the `.com`
and `.net` domains were owned, controlled, or operated by the same
person or organisation, or that they were otherwise affiliated.

The principal findings are:

1.  Public registration records reviewed on 28 November 2026 identified
    Cloudflare, Inc. as registrar for `sanctioned-suicide.net`, with a
    registration date of 28 January 2021.
2.  The `.net` domain used Cloudflare nameservers and
    Cloudflare-associated edge addresses during the collection period.
    These observations do not identify its origin server, physical
    hosting location, registrant, or operator.
3.  Public HTTP requests made during the investigation received
    Cloudflare Managed Challenge responses. No challenge was bypassed.
4.  The live endpoint presented a TLS certificate for the domain.
    Follow-up Certificate Transparency research identified a
    corresponding precertificate record, resolving an apparent gap in
    the initial CT search results.
5.  Internet Archive records documented public forum listing pages and
    archived policy pages between 2023 and 2026. Archive capture counts
    are not measurements of users, posts, or actual activity.
6.  Archived January 2023 terms stated that encouragement of suicide and
    certain harmful content were prohibited. Those statements do not
    establish how effectively the rules were applied in practice.
7.  Ofcom published a Confirmation Decision on 13 May 2026 concerning a
    redacted provider and a redacted online suicide discussion service.
    The decision imposed a £950,000 penalty for continuing
    non-compliance with specified duties under the Online Safety Act
    framework.
8.  The distinctive UK HTTP 451 wording recorded in Ofcom's decision
    matched wording observed on `sanctioned-suicide.net`. The Cloudflare
    nameserver pair described in the decision's technical comparison
    also matched the nameservers observed for the domain. These provide
    **strong circumstantial indicators** of a connection, but Ofcom's
    public decision does not explicitly name `sanctioned-suicide.net`.
9.  A later Ofcom update dated 20 July 2026 stated that the penalty
    remained unpaid and described further access restrictions for the
    vast majority of UK users, alongside continued monitoring.
10. The separate `.com` domain's current registration and DNS
    observations were consistent with Afternic-related domain parking or
    sales infrastructure. Historical DNS records predate its current
    RDAP registration event by several years, but do not establish
    continuity of ownership, purpose, or affiliation with the `.net`
    domain.

**Overall assessment:** The available public evidence supports a
high-confidence circumstantial connection between
`sanctioned-suicide.net` and the redacted service described in Ofcom's
Confirmation Decision. This remains an analytical assessment, not an
explicit identification by Ofcom. The investigation does not establish
the identity of the website's operator or the relationship, if any,
between the `.net` and `.com` domains.

## 3. Scope and methodology

The investigation used publicly accessible sources and limited passive
or low-impact technical observations. Methods included:

-   DNS queries for common record types.
-   WHOIS and RDAP registration lookups.
-   Public TLS certificate inspection.
-   Certificate Transparency searches.
-   Limited HTTP requests to public website paths.
-   Internet Archive Wayback Machine CDX metadata and archived public
    pages.
-   Review of archived terms, privacy, cookie and contact pages.
-   Review of Ofcom webpages and its published Confirmation Decision.
-   Review of a SpiderFoot CSV export and its residual leads.
-   Historical DNS data supplied through a passive DNS source.

Collection was conducted using Termux on Android. Collection timestamps
and SHA-256 hashes were recorded in the underlying case materials.

The investigation did not:
- bypass Cloudflare challenges, geoblocks, authentication, or other access restrictions;
- exploit vulnerabilities or conduct penetration testing;
- access private accounts, private messages, or restricted content;
- identify or attempt to identify anonymous forum members;
- contact forum users or use the website to engage with vulnerable people;
- reproduce individual suicide-related discussions or harmful instructions; or
- infer an individual's identity from technical infrastructure.

Automated OSINT output was treated as leads requiring interpretation,
not as proof.

## 4. Domain registration and DNS observations

### 4.1 `sanctioned-suicide.net`

The RDAP and WHOIS records collected on 28 November 2026 identified:

-   Registrar: Cloudflare, Inc.
-   IANA registrar ID: 1910.
-   Registration date: 28 January 2021, 21:30:02 UTC.
-   Expiry date recorded in the lookup: 28 January 2027, 21:30:02 UTC.
-   RDAP last-changed event: 29 December 2025, 04:10:47 UTC.
-   Nameservers: `louis.ns.cloudflare.com` and `zara.ns.cloudflare.com`.

The DNS responses observed during collection included
Cloudflare-associated IPv4 and IPv6 addresses and an MX record referring
to `mx.yandex.net`.

These observations establish the public registration and DNS responses
returned at the time of collection. They do not reveal the origin
hosting provider, physical server location, domain registrant, or
website operator. Registrant information in the reviewed records was
redacted. Registrar or abuse-contact details must not be mistaken for
registrant identity.

A client-transfer-prohibited status is a domain registration lock; it is
not evidence of enforcement action.

### 4.2 HTTP and Cloudflare responses

Limited requests were made to the homepage and several conventional
public paths, including `robots.txt`, `sitemap.xml`, and `security.txt`
locations. The requests received HTTP 403 responses containing
Cloudflare challenge indicators, including a Managed Challenge page.

This establishes that Cloudflare returned challenge pages to the
investigation's requests at the collection time. It does not establish
that the origin server itself returned HTTP 403 or explain why the
challenge was presented. Potential causes such as security
configuration, request characteristics, IP reputation, or geographic
controls were not independently established.

No attempt was made to circumvent the challenge.

### 4.3 Subdomain observations

Passive research examined seven subdomain names identified through
user-supplied leads and an automated SpiderFoot export. The examined
names returned the same Cloudflare-associated edge addresses observed
for the apex domain during the collection period.

TLS inspection found a wildcard certificate configuration covering the
apex domain and several examined subdomains, while one examined hostname
presented a separate certificate. Hostname matching checks succeeded for
the examined names.

These observations document shared public-facing DNS and certificate
configuration. They do not establish a shared origin server, application
function, physical hosting location, operator, ownership, or
administrative control. A hostname label alone does not prove that a
corresponding service is active or contains private data.

## 5. TLS and Certificate Transparency

The live endpoint presented a TLS certificate for
`sanctioned-suicide.net`, issued by Google Trust Services WE1. Its
validity period began on 22 November 2026 and ended on 20 February 2027.

The initial Certificate Transparency summary reviewed during the
investigation did not display the live certificate. Follow-up research
encountered an HTTP 502 service error from one CT lookup service, which
was recorded as a service error rather than evidence that no certificate
record existed.

A separate query to the SSLMate Cert Spotter API returned a matching
precertificate record. The live certificate and the precertificate
shared the subject, issuer, serial number, validity dates and subject
alternative names. Their encoded certificate hashes differed, as
expected for a precertificate/final-certificate distinction; extension
inspection found the CT precertificate poison extension in the
precertificate record and CT Precertificate SCTs in the live
certificate.

This provides strong evidence that the independent CT record
corresponded to the precertificate associated with the live certificate.
The initial apparent discrepancy was therefore resolved by the follow-up
result. This certificate evidence does not identify the domain owner,
origin server, operator, or physical hosting location.

## 6. Ofcom regulatory material

The investigation reviewed Ofcom's Confirmation Decision dated 13 May
2026. The public decision concerns a redacted provider and a redacted
online suicide discussion service.

The decision found non-compliance involving duties relating to:

-   suitable and sufficient illegal-content risk assessment;
-   measures to prevent users encountering priority illegal content;
-   minimising the length of time priority illegal content remained
    available;
-   swift removal when alerted to, or becoming aware of, priority
    illegal content;
-   content reporting obligations; and
-   complaint procedure obligations.

The decision imposed a £950,000 penalty in respect of continuing
non-compliance. The decision date was 13 May 2026, with a payment
deadline of 12 June 2026.

Ofcom's public update dated 20 July 2026 stated that the fine remained
unpaid and that the provider had made further changes to restrict access
for the vast majority of UK users. Ofcom stated that it had exhausted
the legal routes then available under the Act and would continue
monitoring the geoblock.

The public decision describes the service's structure, including
discussion, recovery and offtopic areas, and records substantial volumes
of user-generated threads and messages. Ofcom also referred to coroners'
reports and correspondence linking multiple UK deaths to the service.
This report deliberately does not reproduce personal or graphic details.

**Critical qualification:** The public decision redacts the provider and
domain identifiers. Its findings must not be represented as an official
Ofcom finding against `sanctioned-suicide.net` unless the identity is
independently established by an unredacted authoritative source.

## 7. Domain attribution assessment

### 7.1 Distinctive UK HTTP 451 wording

Ofcom's Confirmation Decision records wording displayed from 1 July 2025
when users attempting to access two redacted domains from UK IP
addresses received an HTTP 451 page. The wording described a voluntary
UK access restriction associated with legal risks under the Online
Safety Act 2023, stated that the restriction was not the result of a
government request or enforcement action, and referred to the platform
being US-based and to First Amendment protections.

The underlying case materials record an observation of wording on
`sanctioned-suicide.net` matching this distinctive text. This was the
strongest circumstantial attribution indicator identified in the
investigation.

**Reproducibility limitation:** the public edition does not publish the
exact capture date, requested URL path, raw response metadata or complete
text capture for this 451 wording observation. The separate live requests
described in Section 4.2 received Cloudflare 403 challenge responses and
did not reproduce the 451 page. Readers therefore cannot independently
reproduce this specific wording comparison from the currently released
materials. The assessment relies on the investigator-held record
summarised here; that limitation should be considered when weighing the
attribution.

Ofcom recorded the wording as a message displayed by the provider. Its
inclusion in the decision does not mean Ofcom independently endorsed
every claim made in that message.

### 7.2 Cloudflare nameservers

The decision's technical comparison records that three redacted domains
used the same Cloudflare nameserver pair, identified in the decision as
Zara and Louis. The nameservers observed for `sanctioned-suicide.net`
were `zara.ns.cloudflare.com` and `louis.ns.cloudflare.com`.

This is a corroborating technical indicator. Shared Cloudflare
nameservers are not unique and cannot, by themselves, establish common
ownership or control.

### 7.3 Other indicators described by Ofcom

Ofcom also described comparisons involving identical content, timestamps
and URL paths across two domains on 6 November 2025; the same forum
software; identical cryptocurrency wallets under the same banner; and
identical CSS and JavaScript files, alongside similar naming techniques
and font styles.

The relevant domain identifiers and wallet strings are redacted in the
public decision. This investigation did not independently reproduce all
of those comparisons for `sanctioned-suicide.net`.

### 7.4 Assessment

The exact distinctive 451 wording and matching Cloudflare nameserver
pair provide strong circumstantial evidence of a connection between
`sanctioned-suicide.net` and the redacted Ofcom service. The assessment
is **high-confidence circumstantial attribution**.

It is not an explicit public identification by Ofcom. The public
decision does not name `sanctioned-suicide.net`, and redactions prevent
a complete independent comparison of all technical indicators. This
distinction must remain clear in any citation or subsequent discussion.

## 8. Internet Archive findings

The Internet Archive CDX index query returned 45,527 records for the
requested domain pattern and period. The raw index included many records
not useful for a public structural assessment, such as challenge paths,
query-string routes, administrative paths and attachment routes.

A filtered inventory limited to homepage, public forum listing and
category listing paths contained 317 eligible capture records:

| Section | Capture records |
|---|---:|
| Suicide Discussion | 163 |
| Recovery | 65 |
| Offtopic | 59 |
| Politics & Philosophy | 13 |
| Forum Games | 7 |
| Suggestions | 5 |
| Ban Appeals | 2 |
| News & Announcements | 1 |
| Meta category | 1 |
| Homepage | 1 |

Capture records by year:

| Year | Capture records |
|---:|---:|
| 2023 | 59 |
| 2024 | 107 |
| 2025 | 114 |
| 2026 | 37 |

For the Suicide Discussion listing, the filtered inventory contained 163
eligible captures, from 19 February 2023 through 1 September 2026. For
the Recovery listing, it contained 65 eligible captures, from 26 January
2023 through 18 August 2026.

These figures describe archive capture records, not numbers of posts,
users, messages, or active participants. Pagination values are observed
URL paths, not independently verified thread counts or measures of
activity. Wayback capture frequency depends on archive collection
behaviour and does not directly measure forum usage.

No individual user profiles, private messages, or individual discussion
threads were collected for this structural assessment.

## 9. Archived policies

### 9.1 Terms and rules

The archived Terms and Rules page captured on 26 January 2023 stated,
among other things, that user-generated content represented the views of
its author; that the service did not encourage, help, aid or recommend
harmful actions including suicide; that encouraging and unlawful content
was prohibited; that staff could review submitted content; that
operators reserved powers to remove or modify content; and that the
service was restricted to adults. It also advised highly emotional or
suicidal users not to browse at that time.

These are statements contained in an archived policy snapshot. They do
not independently establish how effectively the rules were implemented.
A written prohibition does not demonstrate that prohibited material was
consistently detected, prevented, or removed. The January 2023 snapshot
also does not establish that the wording remained unchanged through
2026.

### 9.2 Privacy policy

The archived Privacy Policy identified the service as Sanctioned Suicide
and described collection of usernames or names, email addresses, IP
addresses and optional profile information. It described collection
through registration, contact forms, browsing and profile use, and use
of information for membership, content contributions and service
communications.

The archived text stated that IP addresses were recorded for certain
actions and were not publicly visible. It contained general security
assurances but did not specify detailed technical security controls,
retention periods, named data processors, or detailed international
data-transfer arrangements.

These are omissions from the captured page, not proof that no additional
policies or procedures existed elsewhere.

### 9.3 Cookie policy

The Cookie Policy captured on 10 February 2023 described essential,
optional and third-party browser storage. It listed XenForo-related
cookies and local-storage items and referred to analytics, embedded
content, social-media sharing and possible advertising cookies. It
described continued use as consent and the archived interface included
an acceptance prompt and a "Learn more" link.

The archived page also mentioned a Cloudflare management add-on
developed by I/O Labs. This is recorded as wording from the archived
page; it does not establish the identity of every data recipient or the
operation of the add-on.

The archived policy does not independently establish actual cookie
deployment, consent compliance, data flows, or retention practices.

### 9.4 Contact and donation page

The archived contact page captured on 26 January 2023 provided a contact
form and ticket system and contained a donation appeal. A cryptocurrency
address was publicly displayed on that archived page. The address is
intentionally omitted from this public report because publishing a
wallet identifier is not necessary to communicate the finding.

The archived capture establishes only that an address appeared on the
page at that time. It does not establish who controlled the wallet,
whether funds were received, who benefited financially, or whether the
address remained in use in 2025 or 2026.

Ofcom's decision separately refers to identical cryptocurrency wallets
under the same banner across redacted domains, but the public passage
redacts the wallet strings. An exact comparison cannot therefore be made
from the available public sources. No wallet ownership or individual
identity is inferred.

## 10. SpiderFoot and residual OSINT leads

The SpiderFoot CSV export contained 511 records. It corroborated
previously documented DNS, Cloudflare and certificate observations and
identified additional subdomain names. The export also contained HTTP
403 responses with Cloudflare challenge indicators, certificate records,
DNS filtering classifications, IP reputation alerts, co-hosted-site
records and results from an active TCP port-scan module.

The IP reputation alerts concerned shared Cloudflare edge addresses.
They do not establish malicious activity by the website. Co-hosted-site
records do not establish common ownership, operators, or origin
infrastructure. The TCP results are recorded as existing scan outputs;
no further active port scanning was undertaken.

Four residual observations were assessed:
- an Internet Archive username-mentions search reference;
- a Tumblr search/reference associated with the target name;
- sanctioned-suicide.com as a similar-domain result; and
- a self-match for sanctioned-suicide.net.

The Internet Archive and Tumblr references do not establish the
existence, authenticity, ownership, or control of any specific account.
The `.net` self-match provides no independent attribution evidence. The
meaning of the export's F/P values was not independently established. No
account holders were contacted or identified.

Automated discovery tools can produce false positives, broad matches and
incomplete results. Their outputs should be treated as leads, not proof.

## 11. Separate assessment: `sanctioned-suicide.com`

The `.com` domain appeared as a similar-domain lead in the SpiderFoot
export. A passive RDAP and DNS collection was performed on 29 November
2026.

The RDAP response recorded:
- Registration event: 28 June 2026, 18:01:42 UTC.
- Expiry: 28 June 2028, 18:01:42 UTC.
- Last changed: 29 August 2026, 07:37:47 UTC.
- Registrar: NameCheap, Inc.
- Status: client transfer prohibited.

RDAP listed Afternic nameservers and a verification nameserver. The live
DNS nameserver query returned only the two Afternic nameservers. The
difference was recorded without assuming its cause.

The collected DNS records included two IPv4 addresses consistent with
Afternic-related infrastructure, no AAAA answer, an empty MX target, an
SPF record of `v=spf1 -all`, and an Afternic SOA primary. These
observations are consistent with Afternic-related domain parking or
sales infrastructure. The actual page purpose was not independently
verified.

The `.com` registration and DNS configuration differ materially from the
collected `.net` configuration.

### 11.1 Historical DNS

A historical DNS export supplied through VuiZ / mnemonic PassiveDNS
contained 26 records: 24 A records and 2 AAAA records, representing 59
reported observations.

The earliest first-seen observation was 22 March 2019, 18:02:50 UTC. The
latest first-seen observation was 4 January 2024, 03:32:11 UTC, and the
latest last-seen observation was 4 January 2024, 03:33:33 UTC. The
dataset included Cloudflare-consistent addresses in 2019, multiple
different IPv4 addresses in 2020 and 2021, and other address
observations in 2023 and January 2024.

The historical observations predate the current RDAP registration event
of June 2026 by several years. This may be consistent with an earlier
registration lifecycle followed by a later registration, but the DNS
observations do not establish expiry, deletion, re-registration,
continuous registration, or continuity of ownership.

The historical addresses differ from the current November 2026 DNS
addresses. The export does not establish when the current
Afternic-related configuration began.

The historical DNS dataset does not establish:
- previous or current registrant identity;
- website content or purpose during historical periods;
- whether the .com domain was associated with the .net forum;
- whether historical and current operators were the same; or
- exact dates of DNS configuration changes.

The 2019 Cloudflare-consistent addresses do not establish a relationship
with `sanctioned-suicide.net`. Shared infrastructure alone is not
evidence of common ownership or operation.

**Conclusion on the two domains:** No evidence collected in this
investigation establishes that `sanctioned-suicide.com` and
`sanctioned-suicide.net` were operated by the same person or
organisation, or that the domains were otherwise affiliated.

## 12. Evidence integrity and preservation

The underlying investigation used SHA-256 manifests to record integrity
hashes for collected files and derived outputs. Evidence groups included
DNS, WHOIS, HTTP and TLS collections; RDAP records; Certificate
Transparency records; Ofcom pages and the Confirmation Decision PDF;
Wayback CDX data and filtered inventories; archived policy HTML;
extracted text; and phase analysis reports.

Some derived text files were regenerated after correcting gzip
decompression. The original captured HTML files were separately
verified, and the regenerated outputs were covered by their own
manifest. An original malformed Certificate Transparency manifest was
retained, and a corrected manifest was created for the relevant CT
evidence files.

The final consolidated report was checked for structural consistency and
duplicate Phase 16 material. Its detached checksums and the case-wide
manifest checksum were verified. The case-wide manifest contained 254
entries at the final verification.

A successful SHA-256 check establishes that a file matches the recorded
digest. It does **not** independently establish the truth of the file's
contents, the authenticity of the original source, or the accuracy of an
analytical conclusion.

The complete internal evidence set contains collection outputs and
working material not reproduced in this public report. Public readers
should consult the repository's evidence index for the materials
intentionally released.

## 13. Findings and confidence assessment

| Finding | Assessment |
|---|---|
| .net registration details and registrar | Verified against the RDAP/WHOIS records collected |
| .net DNS and Cloudflare edge observations | Verified as observations at collection time |
| Cloudflare Managed Challenge responses | Verified as responses received by the investigation |
| TLS certificate presented by the endpoint | Verified |
| Corresponding CT precertificate record | Strongly supported by matching certificate attributes and extension comparison |
| Ofcom Confirmation Decision and penalty | Verified as published regulatory material |
| Connection between .net and redacted Ofcom service | High-confidence circumstantial assessment; not explicitly named by Ofcom |
| Archived forum structure | Verified as Wayback capture metadata, not activity metrics |
| January 2023 archived policy wording | Verified as archived statements, not operational compliance |
| Archived donation address appearance | Verified as a page observation; ownership and transactions unverified |
| Shared edge/certificate configuration across examined subdomains | Verified as public technical observations; origin and function unknown |
| .com current Afternic-related configuration | Consistent with the observed DNS and registration data; page purpose not independently verified |
| Relationship between .com and .net | Not established |
| Identity of website operator or registrant | Not established |
| Authenticity or ownership of accounts referenced by residual leads | Not established |


## 14. Limitations

This investigation has important limitations:

1.  Ofcom's public decision redacts the provider and domain identifiers.
2.  Attribution to `sanctioned-suicide.net` is based on circumstantial
    indicators, principally the distinctive 451 wording and matching
    Cloudflare nameservers.
3.  The investigation did not independently reproduce every technical
    comparison described by Ofcom.
4.  Cloudflare DNS and TLS observations do not reveal the origin host,
    physical server location, registrant, or operator.
5.  Cloudflare Managed Challenge responses prevented direct retrieval of
    requested live website resources; no attempt was made to bypass
    them.
6.  Wayback capture counts and pagination paths are not measures of
    actual user activity or participation.
7.  Archived policies date from January and February 2023 and cannot
    establish the exact policies or practices in force in 2026.
8.  The archived donation address does not establish ownership,
    financial benefit, or continuity of use.
9.  Automated OSINT results may be incomplete or produce false
    positives.
10. Historical DNS observations do not establish registration
    continuity, ownership, domain purpose, or affiliation.
11. Public-source research cannot establish facts that are not disclosed
    by the available records.
12. This report reflects the sources and observations reviewed up to 29
    November 2026. Later changes may not be reflected.

## 15. Overall conclusion

The investigation documents a public technical and archival history for
`sanctioned-suicide.net`, including registration records, DNS
configuration, Cloudflare-mediated HTTP responses, TLS and Certificate
Transparency records, archived public forum structure, and archived
policy material.

It also identifies a substantial circumstantial connection between the
domain and the redacted online suicide discussion service described in
Ofcom's Confirmation Decision. The strongest indicators are the
distinctive matching UK HTTP 451 wording and the matching Cloudflare
nameserver pair. The public decision does not explicitly name
`sanctioned-suicide.net`; the attribution must therefore remain
qualified.

The investigation's separate review of `sanctioned-suicide.com` found
historical DNS observations and a current configuration consistent with
Afternic-related infrastructure. It did not establish a relationship
between the `.com` and `.net` domains.

No evidence collected establishes the identity of the website's
operator, the identity of anonymous users, or the origin hosting
location. The report does not make findings of criminality or legal
liability beyond accurately summarising the published Ofcom decision and
its stated findings concerning a redacted provider.

The investigation has deliberately avoided identifying individual forum
members, reproducing harmful instructions, accessing private material,
or bypassing access restrictions.

## 16. Public-interest and ethical considerations

Research involving suicide-related services requires particular care.
Public availability does not automatically make every piece of
information appropriate to republish.

For that reason, this public report:
- avoids reproducing graphic, instructional, or potentially triggering user-generated content;
- excludes individual usernames, profile details, private communications, and identifying information;
- omits a cryptocurrency address that is not necessary to understand the findings;
- avoids publishing unnecessary low-level infrastructure details that could facilitate targeting or disruption;
- does not encourage readers to visit, join, promote, or interact with the website;
- does not invite harassment, threats, doxxing, vigilantism, or contact with users or staff; and
- distinguishes observations from inference and explicitly records uncertainty.

If readers identify a factual error, they should use the repository's
issue or contact process to provide a source and a clear explanation. Do
not post personal information, private communications, or sensitive
details about vulnerable people.

## 17. Where to get help

**If you are thinking about suicide, self-harm, or feel unsafe, you
deserve support. You do not need to manage this alone.** If possible,
move away from anything you could use to hurt yourself and contact
someone you trust. If there is immediate danger, contact emergency
services now.

### United Kingdom

-   **Immediate danger:** Call **999** or go to the nearest A&E
    department if you or someone else is at immediate risk, has
    seriously injured themselves, or has taken an overdose.
-   **Urgent mental health help in England:** Call **NHS 111** and
    select the mental health option, or use [NHS urgent mental health
    support](https://www.nhs.uk/nhs-services/mental-health-services/where-to-get-urgent-help-for-mental-health/).
-   **Samaritans:** Call **116 123** free, any time, day or night. See
    [Samaritans](https://www.samaritans.org/how-we-can-help/if-youre-having-difficult-time/).
-   **Shout:** Text **SHOUT** to **85258** for free, confidential text
    support in the UK. See [Give us a shout](https://giveusashout.org/).
-   **Under 19:** Call **Childline on 0800 1111**. See
    [Childline](https://www.childline.org.uk/).

### Ireland

-   **Immediate danger:** Call **112 or 999**.
-   **Samaritans:** Call **116 123**, free, 24 hours a day. See
    [Samaritans](https://www.samaritans.org/).

### United States

-   **988 Suicide & Crisis Lifeline:** Call or text **988**, or use [988
    Lifeline online](https://988lifeline.org/). If there is immediate
    physical danger, call **911**.

### Other countries

If you are outside the locations above, contact your local emergency
number or use [Find A Helpline](https://findahelpline.com/) to locate
support services in your country.

These resources are provided for support and safety, not as a substitute
for emergency medical care. Availability and access may vary by
location. If a number does not work where you are, use local emergency
services or a local health professional.

------------------------------------------------------------------------

## 18. Sources and further reading

The principal source categories used in this investigation are:

-   Public RDAP and WHOIS registration records for the domains examined.
-   Public DNS responses collected during the stated collection periods.
-   TLS endpoint observations and Certificate Transparency records,
    including the follow-up Cert Spotter result.
-   Internet Archive Wayback Machine CDX metadata and archived public
    pages.
-   Ofcom's **Confirmation Decision dated 13 May 2026**, concerning a
    redacted provider and online service.
-   Ofcom's public update dated **20 July 2026** concerning the
    provider's unpaid penalty and access restrictions.
-   The SpiderFoot CSV export and its associated assessment.
-   The historical DNS export supplied through VuiZ / mnemonic
    PassiveDNS.

The repository should retain source URLs, capture timestamps, original
files and hashes where publication is appropriate. The report's
conclusions should be revisited if an authoritative source later
identifies the redacted provider or if new evidence materially changes
the assessment.

## 19. Publication note

This report is published by **Elarumi** as an independent public-source
research document for transparency, online-safety awareness and
public-interest documentation.

**We do not condone the website, its content, or any intention to
encourage, facilitate, normalise, or glorify suicide or self-harm.** We
support the safety, dignity and wellbeing of people affected by suicide
and self-harm.

**Report:** Case SS-2026-001\
**Version:** Public edition 1.0\
**Report date:** 29 November 2026\
**Prepared by:** Elarumi

---

## 20. Source register

This register identifies the principal source families and the public locator where one can be stated reliably. It is not a claim that every raw collection URL or every internal evidence file has been published. Exact request URLs, query parameters, local filenames, and collection logs are retained in the underlying case materials where recorded. The raw SpiderFoot CSV is **not** included in this repository; its hash and metadata are documented in the evidence inventory.

| ID | Source | Public locator / retrieval route | Date relevant to this report | Evidence status and limitations |
|---|---|---|---|---|
| S01 | Ofcom investigation case page and outcome updates | [Ofcom case page](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/investigation-into-an-online-suicide-discussion-forum-and-its-compliance-with-duties-to-protect-its-users-from-illegal-content) | Case opened 9 April 2025; outcome update 20 July 2026 | Primary regulatory source. Provider and forum identifiers are withheld. |
| S02 | Ofcom Confirmation Decision | [Non-confidential Confirmation Decision PDF](https://www.ofcom.org.uk/siteassets/resources/documents/enforcement/2026/confirmation-decision-investigation-into-an-online-suicide-discussion-forum.pdf?v=418261) | Decision 13 May 2026; non-confidential publication 22 May 2026 | Primary regulatory document. Redactions prevent direct public identification of the provider/domain. |
| S03 | Ofcom announcement of £950,000 penalty | [Ofcom announcement](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/ofcom-fines-online-suicide-forum-950000) | 13 May 2026 | Primary regulator summary; the forum/provider is not named. |
| S04 | Ofcom later update on access restrictions and unpaid penalty | [Ofcom update on the investigation and enforcement powers](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/online-suicide-forum-investigation-and-review-of-enforcement-powers) | 20 July 2026 (page updated 17 August 2026) | Primary regulator update; describes the vast majority of UK users being restricted, subject to limited exceptions. |
| S05 | Domain registration records for sanctioned-suicide.net | [Verisign .net RDAP endpoint](https://rdap.verisign.com/net/v1/domain/sanctioned-suicide.net) | Collected 28 November 2026 | Public registry record. A registrar is not necessarily the registrant or operator. |
| S06 | Domain registration records for sanctioned-suicide.com | [Verisign .com RDAP endpoint](https://rdap.verisign.com/com/v1/domain/sanctioned-suicide.com) | Collected 29 November 2026 | Public registry record. Historical DNS observations do not establish continuity of registration or ownership. |
| S07 | Live DNS observations | Resolver queries recorded in the case collection logs; exact resolver/query transcript is retained in the internal evidence set | Collection period 28–29 November 2026 | Point-in-time observations; resolver, TTL, and response differences can affect results. No origin attribution is inferred. |
| S08 | TLS certificate and Certificate Transparency | Live endpoint certificate inspection; [Cert Spotter](https://sslmate.com/certspotter/) and public CT records | Certificate valid 22 November 2026–20 February 2027; follow-up CT check during investigation | Certificate/CT observations support certificate correspondence, not operator identity. Exact query records are retained internally. |
| S09 | Internet Archive captures and CDX metadata | [Internet Archive](https://web.archive.org/) and [CDX server documentation](https://github.com/internetarchive/wayback/tree/master/wayback-cdx-server) | Captures reviewed from 2023–2026 | Archive snapshots and CDX records; capture frequency is not a measure of site activity. Exact CDX query/output files are retained internally. |
| S10 | Archived Terms, Privacy, Cookie and Contact pages | Archived page captures retrieved through the Internet Archive; capture dates are stated in Section 9 | Terms/Privacy/Contact: 26 January 2023; Cookie page: 10 February 2023 | Historical snapshots only; not proof of current policy or actual enforcement. |
| S11 | SpiderFoot export | Local source file documented by hash in the evidence inventory; interpretation in Reports 001 and 002 | Scan 28 November 2026, 17:40:58–18:01:58 | 511 rows; SHA-256 a57c1ded2813fd42fee56147ecf563f0f5a384049a1471572d1c216b7d71ba9b. Raw CSV is not committed here. Includes outputs from an active TCP port-scan module. |
| S12 | Historical DNS export | VuiZ / mnemonic PassiveDNS export retained in the internal case evidence | Observations reported 22 March 2019–4 January 2024 | Third-party historical dataset; full export/source query locator is not published in this report. It does not establish ownership or purpose. |
| S13 | Case integrity records | Internal case manifest and detached SHA-256 records; methodology in the repository methodology file | Final verification 29 November 2026 | Hashes support file-integrity checks against recorded digests, not truth or source authenticity. |
| S14 | Internal HTTP response and page-text observations | Investigator-held request/response records described in Sections 4.2 and 7 | Exact capture date for the 451 wording observation is not stated in this public edition; separate live challenge requests were made during the 28–29 November 2026 collection | Raw files are not publicly released. The public edition does not provide the exact 451 request path or response metadata, so readers cannot reproduce that wording comparison. Cloudflare 403 challenge responses establish only what the edge returned at collection time, not origin-server behaviour. |

**Source access and preservation note:** The dates above distinguish publication/capture dates from the later date on which the investigator retrieved or reviewed a source. Where the exact original URL, API query, resolver transcript, or vendor export endpoint is not available in the public repository, this register says so rather than supplying a reconstructed or guessed locator. A future public evidence release should include only reviewed, safe-to-publish source files and their verified hashes.

## 21. Investigation timeline

This timeline separates events described by source documents from collection and analysis events. It is not a claim that the investigation began on the earliest historical date listed.

| Date / time (UTC where stated) | Event | Evidential significance |
|---|---|---|
| 22 March 2019–4 January 2024 | Historical DNS observations for the separate .com domain | Third-party observations; not proof of continuous registration or affiliation. |
| 28 January 2021, 21:30:02 | RDAP/WHOIS creation event recorded for sanctioned-suicide.net | Domain registration metadata; does not identify operator. |
| 26 January 2023 | Internet Archive capture of Terms and Rules, Privacy Policy and Contact page reviewed | Historical policy statements only. |
| 10 February 2023 | Internet Archive capture of Cookie Policy reviewed | Historical policy snapshot only. |
| 19 February 2023 | Earliest eligible Suicide Discussion listing capture in the filtered inventory | Archive capture boundary, not forum launch or activity start. |
| 1 July 2025 | Ofcom decision records that a UK access restriction message was introduced for redacted domains | Source-described regulatory timeline; identity remains redacted. |
| 13 May 2026 | Ofcom issued its Confirmation Decision and imposed a £950,000 penalty on the redacted provider | Primary regulatory event; do not state that Ofcom named the target domain. |
| 22 May 2026 | Non-confidential version of the Confirmation Decision published | Public version contains redactions. |
| 12 June 2026 | Ofcom-stated deadline for payment of the penalty | Later Ofcom update stated it remained unpaid. |
| 20 July 2026 | Ofcom published its outcome update and described access restrictions for the vast majority of UK users | Primary regulatory update; not a global shutdown. |
| 28 November 2026 | SpiderFoot scan/export and primary .net registration/technical collections reviewed | Investigation collection date; SpiderFoot timestamps span 17:40:58–18:01:58 UTC. |
| 29 November 2026 | Separate .com RDAP/DNS and historical DNS assessment recorded; public report edition 1.0 dated | Point-in-time collection and publication date. |
| 29 November 2026 | Case manifest and report structural/checksum checks completed | Integrity/consistency checks only; not independent validation of every underlying claim. |

## 22. Confidence-rating methodology

Confidence labels describe how strongly the available evidence supports a specific proposition. They do not describe the seriousness of a subject, and they are not legal standards.

| Label | Meaning | Appropriate use in this report |
|---|---|---|
| **Verified observation** | A value or response was directly present in a preserved source, capture, or recorded collection output. | Registration fields, DNS answers, HTTP challenge responses, certificate fields, and archive metadata at the stated collection time. |
| **Corroborated** | An important observation is supported by a separate source or independent technical comparison. | The live certificate and corresponding CT precertificate attributes. |
| **Strong circumstantial evidence** | Multiple distinctive indicators support a connection, but direct identification or a complete evidential chain is absent. | The matching distinctive HTTP 451 wording and Cloudflare nameserver pair in the .net / redacted Ofcom-service comparison. |
| **Consistent with** | The observations fit an explanation, but other explanations remain possible and the proposition is not independently confirmed. | The current .com DNS/RDAP configuration being consistent with Afternic-related parking or sales infrastructure. |
| **Unverified lead** | An automated match, third-party association, or incomplete observation has not been independently confirmed. | Internet Archive/Tumblr account references, similar-domain results, reputation alerts, and co-host records. |
| **Not established** | The available evidence does not support a reliable conclusion on the proposition. | Operator identity, registrant identity where redacted, origin host, individual account ownership, and .com/.net common ownership. |

A confidence label applies only to the proposition and evidence described beside it. It must not be transferred to adjacent claims. In particular, high-confidence circumstantial attribution is not equivalent to an explicit Ofcom identification, proof of common ownership, or identification of a natural person.

## 23. Public evidence index and release boundaries

The repository currently publishes the following report-level materials:

| Public item | Repository location | What it provides |
|---|---|---|
| Full public investigation report | reports/003-full-public-investigation-report.md | Findings, limitations, source register, confidence method, timeline, safety notice and corrections process. |
| Initial reconnaissance report | reports/001-initial-recon.md | Summary of the SpiderFoot scan and initial technical observations. |
| SpiderFoot findings interpretation | reports/002-spiderfoot-findings.md | Interpretation and limitations of the automated export. |
| Evidence inventory | evidence/README.md | Available evidence metadata and provenance standards. |
| SpiderFoot export guide | evidence/spiderfoot-export-guide.md | Field-level explanation and assessment of the export. |
| Methodology | methodology/README.md | Collection, verification, and safety boundaries. |

The following are **not** currently released as raw public evidence in this repository:
- the original 511-row SpiderFoot CSV;
- the complete internal case directory and its 254-entry checksum manifest;
- raw resolver transcripts and all exact DNS query logs;
- full HTTP/TLS collection files and unfiltered request/response material;
- all Wayback CDX query outputs and derived working files;
- the complete historical DNS vendor export; and
- internal working notes, intermediate scripts, and phase-by-phase analysis files.

These items are not represented as publicly downloadable evidence. They may contain unnecessary technical detail, third-party data, working material, or context that requires further review. Their omission does not mean they do not exist. No raw file should be described as publicly available unless it is actually committed and accessible in the repository.

The report intentionally excludes personal identifiers, private communications, individual forum discussions, the archived cryptocurrency address, and unnecessary infrastructure detail. This is a deliberate safety and data-minimisation boundary.

## 24. Clarification of passive and active collection

The investigation is best described as **public-source OSINT with passive research and limited direct, low-impact technical requests**, not as exclusively passive collection.

- Passive or externally sourced work included RDAP/WHOIS review, DNS and historical DNS data, public CT searches, Internet Archive records, published Ofcom material, and third-party reputation or co-host datasets.
- Direct requests were limited to conventional public website paths and ordinary TLS inspection. Requests received Cloudflare challenge responses; those challenges were not bypassed.
- The SpiderFoot export contains results attributed to an active TCP port-scan module (sfp_portscan_tcp). These are existing automated scan outputs included in the reviewed export. The report does not claim that every module was passive, and no additional active port scanning was performed as part of the later review.
- No exploitation, authentication attempts, vulnerability testing, account access, private-message access, or circumvention of access controls was undertaken.

This wording supersedes any broader description elsewhere in repository documentation that characterises every element of the work as passive.

## 25. Corrections, version history and contact

### Version history

| Version | Date | Change |
|---|---|---|
| Public edition 1.0 | 29 November 2026 | Original committed public report. Preserved in the repository's Git history. |
| Public edition 1.1 | 29 November 2026 | Added a prominent non-endorsement notice; source register; investigation timeline; confidence-rating methodology; public evidence/release index; explicit active/passive methodology clarification; corrections/version policy; and improved Markdown lists/tables. No new attribution claim is introduced by these editorial additions. |
| Public edition 1.2 | 29 November 2026 | Added a research-purpose and reuse notice explaining the online-harm identification and online-safety purpose, while clarifying that it is not an open-source/Creative Commons licence and does not grant blanket reuse rights. |
| Public edition 1.3 | 29 November 2026 | Clarified that the 451 wording comparison relies on an investigator-held capture whose exact date, request path and response metadata are not included in the public release; distinguished it from later live 403 Cloudflare challenge responses. | Improves disclosure of a material reproducibility limitation; does not add evidence or change the analyst's stated confidence assessment. |

### Corrections policy

Readers who identify a factual error should open an issue in the repository, or submit a correction through the repository's available contact route. A useful correction should identify:
1. the report section and exact statement;
2. the proposed correction;
3. a primary source or independently verifiable evidence supporting it; and
4. the date the source was accessed or collected, where relevant.

Corrections will be assessed against the underlying evidence. Material changes should be recorded in a new version and Git commit; prior versions should remain recoverable through repository history. A correction request is not automatically accepted, and unsupported allegations, personal data, private communications, threats, or attempts to identify individuals will not be published.

### Publication status and scope

**Public edition 1.3 — 29 November 2026.** This is a public-facing summary and assessment, not a complete disclosure of the internal case file. The source register and public evidence index describe those boundaries. The report should be revisited if new authoritative material becomes available or if a documented factual correction materially changes an assessment.


## 26. Research purpose and licence notice

### Research purpose

This investigation is conducted to help identify, document, and understand potentially harmful behaviour and risks that can occur online. It uses publicly available information and evidence-led analysis to examine observable online-safety concerns, patterns, platform and infrastructure context, and relevant public regulatory material. The broader aim is to support awareness, accountability, safer online environments, and informed discussion of harmful online activity.

The investigation does **not** assume that every person, account, domain, service, or technical association encountered is harmful. Findings must be assessed individually and proportionately. Technical indicators and automated matches are leads or observations, not proof of a person's intent, identity, or wrongdoing. This work is not intended to encourage vigilantism, harassment, doxxing, unauthorised access, or interference with services.

### Licence and reuse

This is a research-purpose and reuse notice, **not a grant of an open-source or Creative Commons licence**. No blanket permission is granted by this notice to reproduce, redistribute, modify, or commercially exploit the report or repository contents. Third-party documents, datasets, trademarks, archived material, and other referenced works remain subject to their respective owners' rights and terms. Referencing or linking to a source does not transfer rights in that source.

Anyone wishing to quote or reuse original Elarumi-authored material should seek permission from the relevant rights holder unless a legal exception or other applicable licence permits that use. Any permitted quotation or reference should preserve context, attribution, limitations, and the distinction between direct observations and interpretation. Reuse must not imply endorsement by Elarumi or misrepresent the findings.

Nothing in this notice authorises access to restricted systems, circumvention of technical controls, collection of private information, identification or targeting of private individuals, or contact with people discussed in the research.
