# Sanctioned Suicide - Independent OSINT Investigation

**Independent open-source intelligence (OSINT) research into publicly available domain records, DNS and network observations, TLS certificates, archived website material, and UK online-safety regulatory records relating to Sanctioned Suicide.**

This Elarumi investigation documents what public evidence supports—and, equally importantly, what it does not establish. It distinguishes direct observations, corroborated findings, unverified leads, and cautious analytical interpretation. The work is intended to support online-safety awareness, public-interest research, and accountable evidence handling.

**Research topics:** open-source intelligence (OSINT), domain research, DNS analysis, Certificate Transparency, Internet Archive research, online safety, regulatory records, digital evidence preservation, and evidence-based investigation.

> [!CAUTION]
> **🔴 IMPORTANT NOTICE - NON-ENDORSEMENT**
>
> Elarumi does **not** endorse, promote, support, recommend, or condone Sanctioned Suicide, its content, activities, or any intention to encourage, facilitate, normalise, or glorify suicide or self-harm. This repository documents independent public-interest research; it is not promotional material and is not an invitation to visit or participate in the website.

## Repository contents

- `reports/001-initial-recon.md` - Initial domain and infrastructure reconnaissance.
- `reports/002-spiderfoot-findings.md` - Consolidated SpiderFoot observations and cautious interpretation.
- `reports/003-full-public-investigation-report.md` - Full public-facing investigation report (public edition 1.3), including the red non-endorsement notice, research-purpose and licence notice, source register, timeline, confidence methodology, evidence-release index, collection-method clarification, corrections policy, findings, limitations, and support resources.
- `evidence/spiderfoot-export-guide.md` - Detailed guide to the SpiderFoot CSV: fields, scan totals, key observations, limitations, and recommended verification.
- `evidence/README.md` - Evidence inventory and provenance standards.
- `methodology/README.md` - Collection and verification standards.

## SpiderFoot scan at a glance

The supplied export contains **511 observations**, generated on **2026-11-28**, across **27 modules** and **40 observation types**. The largest category is `CO_HOSTED_SITE` (288 rows), which represents shared-infrastructure associations and must not be interpreted as proof of common ownership.

**Original CSV SHA-256:** `a57c1ded2813fd42fee56147ecf563f0f5a384049a1471572d1c216b7d71ba9b`

The CSV itself has not yet been committed as a raw repository file; the guide documents the export and its findings. Keep the original export unchanged and add it separately when binary/file upload is available.

## Evidence labels

- **Observed:** directly present in the supplied scan or public record.
- **Corroborated:** independently confirmed by a separate reliable source.
- **Unverified lead:** automated association requiring independent confirmation.
- **Interpretation:** cautious explanation of what an observation does and does not establish.

## Important limitations

Cloudflare edge addresses are not origin-server attribution. Co-hosted sites, automated account matches, DNS filter classifications, and redacted WHOIS location fields must not be treated as proof of ownership, identity, or malicious activity. The scan encountered Cloudflare challenge responses and did not retrieve the underlying application.

The public report distinguishes observations from inference and does not claim that Ofcom explicitly named `sanctioned-suicide.net`; it assesses the available connection as circumstantial. It also does not establish common ownership or operation of the `.net` and `.com` domains.

This repository documents lawful public-source research using passive collection and limited direct, low-impact requests. The existing SpiderFoot export includes output from an active TCP port-scan module; the recorded port observations were against shared Cloudflare edge infrastructure, not a confirmed origin server, and no further active port scanning was performed during the later review. The investigation did not attempt account access, bypass access controls, identify private individuals, or reproduce suicide instructions. The public report expressly states that Elarumi does not endorse or condone the website or its intentions and includes support resources for readers who may need help.

## Research purpose

This investigation documents public information to help identify and understand potentially harmful behaviour and online-safety risks. It is intended to support awareness, accountability, and safer online environments—not to target private individuals or encourage harassment. See the full report's **Research purpose and licence notice** for the reuse and third-party-rights statement.
