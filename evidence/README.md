# Evidence Inventory

## SpiderFoot export

The supplied `SpiderFoot.csv` was inspected locally and contains:
- 511 observations and 6 columns.
- 27 SpiderFoot modules and 40 distinct observation types.
- Recorded observation timestamps from 2026-11-28 17:40:58 to 18:01:58.
- File size: 127,870 bytes.
- SHA-256: `a57c1ded2813fd42fee56147ecf563f0f5a384049a1471572d1c216b7d71ba9b`.

**Repository status:** the raw CSV is not yet present in this repository. The detailed interpretation and field guide is in `spiderfoot-export-guide.md`. Do not mistake that guide for the original row-level evidence.

## Other source material

- User-supplied WHOIS output for `sanctioned-suicide.net`.
- DNS, HTTP, certificate, and third-party reputation observations summarized in Reports 001 and 002.

## Provenance fields to preserve

For every evidence item, record:
- Original filename and SHA-256 hash.
- Source URL or tool/module name.
- Collection timestamp and timezone.
- Original publication/update date, where available.
- Relevant raw value.
- Classification: observed, corroborated, unverified, disputed, or false positive.
- Limitations and corroborating sources.

Do not commit credentials, session cookies, private personal information, or unrelated personal data. Keep raw exports unchanged; review them for accidental personal data before publication.
