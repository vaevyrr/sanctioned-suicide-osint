# Sanctioned Suicide — Independent OSINT Investigation

**An independent, public-interest investigation by Elarumi and Vaeyrr into publicly available domain records, DNS and network observations, TLS certificates, archived material, and UK online-safety regulatory records relating to Sanctioned Suicide.**

**Current public edition: 1.3.** The public report and its supporting publication pages are maintained on the Elarumi Investigates website.

This project records what the available evidence supports—and, just as importantly, what it does not establish. It separates direct observations, independently corroborated findings, unverified leads, and cautious analytical interpretation. Its purpose is online-safety awareness, accountable research, and careful evidence preservation.

**Research areas:** open-source intelligence (OSINT), domain and DNS research, Certificate Transparency, Internet Archive research, online safety, regulatory records, digital evidence preservation, and evidence-based investigation.

> [!CAUTION]
> ## Important notice — non-endorsement
>
> Elarumi does **not** endorse, promote, support, recommend, or condone Sanctioned Suicide, its content, activities, or any intention to encourage, facilitate, normalise, or glorify suicide or self-harm.
>
> This repository is an independent research record. It is not promotional material, an invitation to visit the website, or an endorsement of its content. **Do not visit, search for, or attempt to access the subject domains as a result of this repository.**

## Investigation principles

The investigation is guided by the following principles:

- **Evidence before inference.** Claims should be traceable to a source or a clearly described observation.
- **Calibrated language.** Confidence and uncertainty must be stated; an association is not proof.
- **Data minimisation.** Do not expose private individuals' personal information or encourage attempts to identify them.
- **Non-interference.** Do not attempt account access, bypass access controls, disrupt services, or conduct intrusive testing.
- **No harassment or vigilantism.** Findings must not be used to target, threaten, contact, or harass individuals.
- **Corrections and transparency.** Material errors, limitations, and changes to the research record should be documented.

## Repository contents

| Path | Description |
| --- | --- |
| `reports/001-initial-recon.md` | Initial domain and infrastructure reconnaissance. |
| `reports/002-spiderfoot-findings.md` | Consolidated SpiderFoot observations and cautious interpretation. |
| `reports/003-full-public-investigation-report.md` | Public investigation report (edition 1.3), including findings, source register, timeline, confidence methodology, evidence-release index, limitations, corrections policy, and reader support resources. |
| `evidence/spiderfoot-export-guide.md` | Guide to the SpiderFoot CSV export, its fields, scan totals, observations, limitations, and recommended verification. |
| `evidence/README.md` | Evidence inventory and provenance standards. |
| `methodology/README.md` | Collection and verification standards. |

The public-facing investigation is also published through the Elarumi website:

- **[Elarumi — Independent Investigations](https://vaevyrr.github.io/sanctioned-suicide-osint/)**

## Evidence snapshot

The supplied SpiderFoot export contains **511 observations**, generated on **28 November 2026**, across **27 modules** and **40 observation types**.

The largest category is `CO_HOSTED_SITE` (**288 rows**). These are shared-infrastructure associations; they do **not** establish common ownership, control, identity, intent, or wrongdoing.

**Original CSV SHA-256:**

```
a57c1ded2813fd42fee56147ecf563f0f5a384049a1471572d1c216b7d71ba9b
```

The original CSV has not been committed as a raw repository file. The accompanying guide documents the export and its findings. The hash is provided for integrity comparison; it does not independently verify the accuracy or completeness of the underlying observations.

## Evidence labels

Use these labels consistently when reading or extending the investigation:

- **Observed** — directly present in a supplied scan, record, or source.
- **Corroborated** — independently confirmed by a separate reliable source.
- **Unverified lead** — an automated match or association that still requires independent confirmation.
- **Interpretation** — a reasoned explanation of what an observation may mean, including its limitations.

Do not promote an unverified lead to a finding without independent support.

## Findings and limitations

- Cloudflare edge addresses are not, by themselves, origin-server attribution.
- Co-hosted sites and shared infrastructure do not prove common ownership or operation.
- Automated account matches do not establish that accounts belong to the same person.
- DNS filter classifications are not proof of malicious activity.
- Redacted WHOIS location fields do not identify an operator.
- The SpiderFoot scan encountered Cloudflare challenge responses and did not retrieve the underlying application.
- The public report does **not** claim that Ofcom explicitly named `sanctioned-suicide.net`; the assessed connection is circumstantial.
- The investigation does **not** establish common ownership or operation of the `.net` and `.com` domains.

The supplied SpiderFoot export includes output from an active TCP port-scan module. The recorded port observations concerned shared Cloudflare edge infrastructure, not a confirmed origin server. No further active port scanning was performed during the later review.

These limitations are substantive: technical proximity, shared infrastructure, archive results, and automated correlations must not be treated as proof of identity, ownership, intent, or wrongdoing.

## Research scope and safety

This repository documents lawful public-source research using passive collection and limited direct, low-impact requests. The investigation did not attempt to:

- access accounts or private systems;
- bypass authentication, access controls, or technical restrictions;
- identify or expose private individuals;
- disrupt, degrade, or interfere with services;
- reproduce suicide or self-harm instructions; or
- encourage contact, harassment, threats, or vigilante action.

Do not use this repository as a starting point for accessing the subject website or contacting people associated with it. Do not add private personal information, credentials, access tokens, or other secrets to issues, commits, evidence files, or discussions.

## Reader wellbeing

Some material concerns suicide, self-harm, and online harm. Please take breaks or stop reading if the subject matter is distressing. The public report includes support resources for readers who may need help. If you or someone else is in immediate danger, contact emergency services in your location.

## Corrections and responsible contributions

If you identify a factual error, broken reference, unclear attribution, or missing limitation, please use the repository's available correction/contact route or open an issue that describes the specific problem without reproducing harmful material or exposing personal information.

Useful contributions should:

1. identify the exact claim, source, or file in question;
2. provide a reliable public source or reproducible, non-invasive verification method;
3. distinguish new observations from interpretation;
4. explain uncertainty and alternative explanations; and
5. avoid personal data, harassment, access attempts, or operational instructions that could facilitate harm.

Contributions are not an endorsement of the subject website. Maintainers should preserve provenance and document material changes to published findings.

## Purpose

The purpose of this investigation is to document public information that may help people understand online-safety risks and assess the available evidence responsibly. It supports awareness, accountability, and safer online environments—not promotion, targeting, or harassment.

**Protect. Preserve. Improve.**

---

*This README is an orientation to the project, not a substitute for the full report, source register, evidence inventory, or methodology. Consult those materials for detailed claims, provenance, and qualifications.*
