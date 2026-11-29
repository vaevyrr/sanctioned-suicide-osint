---
layout: page
title: "Independent Verification Guide"
description: "A safe, reproducible guide to checking public claims in the SS-2026-001 investigation without targeting individuals or bypassing access controls."
permalink: /verification/
---

## Purpose

This guide helps readers independently check the public claims in SS-2026-001 using primary public sources. It is not a request to access the subject website, contact its users, probe infrastructure or reproduce every collection step.

You can verify many of the cited public records without interacting with the subject service at all.

## 1. Start with the regulator's own record

1. Open the [Ofcom investigation page](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/investigation-into-an-online-suicide-discussion-forum-and-its-compliance-with-duties-to-protect-its-users-from-illegal-content).
2. Read the update history and note the dates.
3. Open the [Confirmation Decision PDF](https://www.ofcom.org.uk/siteassets/resources/documents/enforcement/2026/confirmation-decision-investigation-into-an-online-suicide-discussion-forum.pdf?v=418261).
4. Confirm which identifiers are redacted and distinguish what the regulator states from what this report infers.

**Verification boundary:** the public decision does not explicitly identify sanctioned-suicide.net. Do not quote this report as saying that it does.

## 2. Check public registration records

The registry's RDAP endpoints can be opened directly:

- [.net RDAP record](https://rdap.verisign.com/net/v1/domain/sanctioned-suicide.net)
- [.com RDAP record](https://rdap.verisign.com/com/v1/domain/sanctioned-suicide.com)

Compare the returned dates, registrar and nameserver fields with the collection dates in the report. RDAP is a point-in-time registry response; records can change.

**Verification boundary:** registration data does not necessarily identify a registrant or operator. Do not infer a person's identity from a registrar, privacy service or technical provider.

## 3. Understand archive evidence

The [Internet Archive](https://web.archive.org/) and its [CDX documentation](https://github.com/internetarchive/wayback/tree/master/wayback-cdx-server) explain how archived captures and index records work.

When reviewing an archived capture, note:
- the capture timestamp;
- the exact URL and status recorded;
- whether the page loaded completely;
- whether assets or embedded content are missing; and
- whether the capture is a historical snapshot rather than a current statement.

**Verification boundary:** archive counts are not user counts, post counts or a reliable measure of actual activity.

## 4. Understand technical evidence

Public DNS, RDAP, TLS and Certificate Transparency records can help establish what was observable at a particular time. They do not, by themselves, establish the identity of an operator or common control of infrastructure.

The report also discusses an existing SpiderFoot export. Automated findings should be checked against their underlying source and timestamp. A tool's output is not a verdict; it is a lead to assess.

## 5. Compare each conclusion with the matrix

Use the [claim-to-evidence matrix]({{ '/claims/' | relative_url }}) to locate the source references for each major proposition. Then consult the [public evidence register]({{ '/evidence/' | relative_url }}) and [source directory]({{ '/sources/' | relative_url }}).

Ask:
- Does the cited source directly state the claim?
- Is the source primary or secondary?
- Does the date match the period being discussed?
- Is there an alternative explanation?
- Does the report label inference and uncertainty clearly?
- Does the conclusion go further than the evidence?

## 6. Reproducibility and safety

This publication does not provide instructions for bypassing access restrictions, scanning a live service, exploiting systems, identifying anonymous people or contacting users. Do not attempt to reproduce restricted or intrusive activity.

Where an observation cannot be independently reproduced from public sources, it should remain labelled as a report-held observation with an appropriate limitation—not upgraded to a verified fact.

## A small field guide to investigative overconfidence

- A shared nameserver is not a family tree.
- A matching banner is not a signed confession.
- An archive snapshot is not a time machine with CCTV.
- A tool reporting a lead does not mean the lead has passed the exam.
- “I found it on the internet” is not a citation format.

The jokes are aimed at bad analytical habits, not private people or vulnerable users. Serious claims still need serious evidence.

## Corrections and responses

If you find a material error, provide the exact claim, the source and the reason it changes the assessment through the [corrections and contact pages]({{ '/corrections/' | relative_url }}). Relevant evidence-supported responses are welcome. Harassment, threats and attempts to identify or contact private individuals are not.

Return to the [full investigation report]({{ '/report/' | relative_url }}).
