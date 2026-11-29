---
layout: page
title: "Reproducibility and Collection Log"
description: "Documents which SS-2026-001 observations can be independently checked from public sources and which remain limited by unreleased records."
permalink: /reproducibility/
---

## Purpose

This log separates independently repeatable public checks from observations that rely on investigator-held material or third-party datasets. It is not a request to visit the subject website, scan its infrastructure or reproduce potentially harmful content.

## Reproducibility categories

- **Publicly repeatable:** a reader can consult the cited public source and check the same published record, subject to normal changes over time.
- **Point-in-time only:** the observation may change as DNS, certificates, web responses or registry records change. The collection date and source must be considered.
- **Partially reproducible:** some supporting context is public, but key raw data or collection metadata are not released.
- **Not independently reproducible from this release:** the relevant raw material or exact locator is not public.

## Public source checks

| Source family | Public check | Important limitation |
|---|---|---|
| Ofcom case page and decision | Read the published case page and non-confidential decision linked in the [source directory]({{ '/sources/' | relative_url }}). | Provider and forum identifiers are redacted. The public decision does not name the domains assessed in this report. |
| Domain registration | Query the relevant registry RDAP record linked in the source directory. | Results are point-in-time records and do not necessarily identify the registrant or operator. |
| DNS | Use a reputable public DNS resolver and record resolver, query, timestamp and returned TTL. | DNS can change; different resolvers and cache states may return different answers. Do not treat shared infrastructure as proof of ownership. |
| TLS / Certificate Transparency | Review the public certificate records and certificate-transparency references cited in the source directory. | Certificate issuance does not identify the person operating a website. |
| Internet Archive | Review the archive's public interface and documented CDX metadata. | Snapshots may be incomplete, altered by capture limitations or unavailable. Capture counts do not measure users or activity. |
| Public report and claim matrix | Compare each claim with the sources listed beside it. | A citation supports only the proposition it actually addresses. |

## Investigator-held and restricted materials

The following materials are not included in the public release:

- The original SpiderFoot CSV and complete internal case directory.
- Full raw DNS resolver transcripts and collection logs.
- Full HTTP/TLS request and response files.
- All Internet Archive CDX output and working notes.
- The complete historical PassiveDNS vendor export.
- Intermediate scripts and unfiltered tool output.
- The investigator-held HTTP capture used for the 451 wording comparison.

The public report's 451 wording comparison has a specific reproducibility limitation: its exact capture date, request path and response metadata are not included in the public release. The later live requests that returned Cloudflare 403 challenge responses are separate observations and do not reproduce the 451 wording. This limitation is documented in the report, claim matrix and evidence register.

## Collection and tool disclosure

The methodology page describes the source families and techniques used. The existing SpiderFoot export includes output attributed to an active TCP port-scan module. The later review did not conduct further active port scanning. The investigation therefore must not be described as exclusively passive.

Tool names and versions should be treated as collection context, not a substitute for source validation. Automated findings are leads until independently checked.

## Safe verification boundaries

Readers should use the cited public documents and registry/reference services only. Do not:

- Visit or interact with the subject forum.
- Probe endpoints, scan ports, enumerate accounts or test access controls.
- Bypass challenges, blocks, georestrictions or authentication.
- Attempt to identify or contact users, staff or infrastructure operators.
- Publish personal data or unredacted material.

If a public source has changed since collection, record the date and exact source consulted. A difference does not automatically mean that the original observation was fabricated; it may reflect ordinary changes over time.

## Reporting a reproducibility issue

Use the [contact and right-of-reply page]({{ '/contact/' | relative_url }}) or [corrections process]({{ '/corrections/' | relative_url }}). Identify the exact claim, provide a public source or safe reproducible observation, and explain the difference. Do not submit private personal information or material obtained through unauthorised access.

*Reproducibility is not a dare to poke the target. It is a way to let readers check the record safely.*
