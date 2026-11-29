---
layout: page
title: "Publication Operations"
description: "Editorial workflow, publication review and moderation boundaries for the Elarumi investigation website."
permalink: /publication-operations/
---

## Editorial control centre

This page documents the publication workflow and links to the existing authenticated administration tools. It does not itself grant publishing permissions or change live website content.

<div class="admin-warning" role="note">
  **Access boundary:** GitHub Pages is a static public publication. A browser-only checklist is not an access-control system. Publishing, changing case records or moderating submissions must happen through authenticated server-side controls and reviewed GitHub changes.
</div>

## Existing authenticated administration

- [Open the application and team review panel]({{ '/admin/' | relative_url }}) — requires the configured administrator key or an approved team reviewer session.
- [Open the account portal]({{ '/account/' | relative_url }}) — account holder functions.
- [Open the public feedback page]({{ '/feedback/' | relative_url }}) — submissions are handled separately from the public report.
- [Open the corrections policy]({{ '/corrections/' | relative_url }}) — public corrections and updates.
- [Open the transparency log]({{ '/transparency/' | relative_url }}) — publication status and editorial record.

## Required publication review

Before a report or evidence-register change is merged, reviewers should confirm:

1. Every factual statement has a source or is explicitly labelled as analysis.
2. Source dates, collection dates and publication dates are not conflated.
3. Confidence wording matches the exact proposition and its limitations.
4. Private personal information, private communications and unnecessary identifiers are excluded.
5. No instructions invite readers to visit the subject service, contact individuals or probe infrastructure.
6. Corrections and material changes are recorded in the public change log.
7. Internal links, accessibility and mobile layouts pass the website quality audit.
8. A second reviewer has checked high-impact attribution statements.

## Moderation principles

Application and feedback moderation should be limited to the stated purpose. Do not publish private reviewer notes, account credentials, personal details or unverified allegations. Preserve a minimal audit trail for privileged changes and apply retention limits to submissions.

## What this page does not do

It does not provide a CMS, approve content, publish files, delete submissions or change user permissions. Those actions require explicit authenticated API support, server-side authorization, audit logging and separate testing. No client-side-only control is presented as secure administration.
