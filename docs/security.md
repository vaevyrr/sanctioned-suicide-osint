---
layout: page
title: "Website Security"
description: "Responsible security reporting guidance and technical scope for the Elarumi SS-2026-001 publication."
permalink: /security/
---

## Scope

The public pages are a static GitHub Pages publication. Account registration, sign-in and authenticated application/research APIs are handled separately by the Cloudflare Worker and D1 database; static files do not themselves enforce access control.

## Recruitment service

The volunteer application form uses a Cloudflare Worker and D1 database. The private recruitment dashboard is a noindex page; application records are returned only after the Worker validates an administrator bearer key. The key is held in page memory during a dashboard session and is not written to browser local storage.

The current reviewer access model uses one shared administrator key. Reviewer labels in the audit log are self-entered and are not proof of identity. The project owner should distribute the key only to authorised reviewers, use a password manager, rotate it immediately if exposed, and consider placing the admin route behind an additional Cloudflare Access policy and rate-limit rule before accepting real applications. Do not treat a hidden dashboard URL or noindex directive as an access-control mechanism.

Cloudflare D1 is the primary application record. Google Sheets, when configured, is a restricted working copy. Spreadsheet-sync failures are logged and can be retried by an authorised reviewer. Deletion attempts to remove both copies; if the dashboard reports a spreadsheet deletion warning, an authorised reviewer must verify and remove the remaining row manually.

## Responsible reporting

Do not attempt to access restricted systems, bypass controls, scan or stress infrastructure, exploit vulnerabilities, or access another person's information.

Do not publish credentials, exploit details or sensitive vulnerability information in a public issue. If GitHub's private vulnerability reporting is enabled for this repository, use it. Otherwise, contact GitHub Support for guidance on a private disclosure route.

## Security limitations

The publication relies on GitHub Pages and third-party services such as Google Fonts. Their infrastructure and security controls are outside the direct control of this publication. This page is informational and does not claim that the site has undergone an independent penetration test or security certification.

## Updates

Material changes to site security practices or functionality should be reflected in this notice and the publication history.

## Restricted research directory

The public Subdomain & Infrastructure Analysis page contains non-navigational findings only. The Research Directory is a separate page backed by the Cloudflare Worker and D1 database. API access is restricted to active, administrator-approved team accounts; the static GitHub Pages files do not contain research records.

Team members sign in through the existing account API. The page stores the session token in tab-scoped session storage and sends it in an Authorization header. The Worker checks the session and team-account status on every directory request. The directory is not protected merely by its unlisted URL or its noindex setting.

Records are intentionally structured without a hostname field. The API rejects direct URLs and common hostname-like values. Do not enter direct access routes, raw hostnames, personal information, private messages or harmful material. The directory is for technical observations, evidence references, dates, confidence labels and limitations.

Before enabling the directory in production, apply the worker/migrations/0002_research_records.sql migration to the remote D1 database and deploy the updated Worker. Team accounts must be approved by an administrator through the existing account administration process. Do not share account passwords.
