---
layout: page
title: "Public Evidence Integrity Manifest"
description: "Explains the integrity and checksum status of files released with the SS-2026-001 public investigation."
permalink: /evidence-manifest/
---

## Purpose

An integrity manifest records the exact files made available in a public evidence release and provides a cryptographic digest so readers can detect whether a downloaded copy differs from the published artifact.

## Current release status

**No raw case-evidence bundle or original investigator-held evidence files are released for download by this website.** The public evidence register describes source families and release boundaries; it is not a raw evidence download directory.

For that reason, this page does not invent checksums for private or unreleased material. The internal case integrity records described as S13 are not a substitute for a public manifest, and their existence does not make the underlying evidence independently available.

The public report, source directory, evidence register and claim matrix are web publications maintained in the Git repository. Their exact revision history can be reviewed through the [repository commit history](https://github.com/vaevyrr/sanctioned-suicide-osint/commits/main/). Git object identifiers are not represented here as SHA-256 file checksums.

## Manifest status table

| Artifact class | Public download bundle | SHA-256 published here | Status |
|---|---:|---:|---|
| Original SpiderFoot export | No | No | Withheld; active TCP scan module output is disclosed in the report. |
| Full DNS resolver transcripts | No | No | Investigator-held collection records are not released. |
| Full HTTP/TLS captures | No | No | Raw records are not released; S14 limitations are documented. |
| Historical PassiveDNS export | No | No | Third-party dataset; not publicly redistributed. |
| Internal working notes and scripts | No | No | Not part of the public evidence release. |
| Public report and supporting pages | Web pages in the repository | Repository revision history | Versioned as source files; not packaged as a raw evidence bundle. |

## How a future public file will be recorded

If a non-sensitive evidence artifact is approved for release, its manifest entry should include:

1. Stable evidence ID and exact filename.
2. SHA-256 digest calculated from the exact released bytes.
3. File size in bytes and media type.
4. Creation or collection date, where safe to disclose.
5. Whether the file is original, redacted, transformed or derived.
6. Source/provenance reference and any transformation notes.
7. Release version and repository commit.

Checksums help detect accidental or deliberate changes to a file after publication. They do **not** prove that the underlying source is authentic, complete, accurate or truthful.

## Privacy and safety boundary

Do not request or upload private communications, personal identifiers, account credentials, individual forum discussions, suicide/self-harm instructions, or data obtained through unauthorised access. A file will not be published merely because it can be hashed.

*An honest empty release register is better than a checksum attached to evidence nobody can inspect.*
