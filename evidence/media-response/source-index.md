# Journalist Source Index — SS-2026-001

This index points to public primary sources and the public report's source IDs. It does not imply that every underlying working file is public.

## Regulatory primary sources

| Case ID | Public source | Publication / relevant date | Relevance and boundary |
|---|---|---|---|
| S01 | [Ofcom investigation case page](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/investigation-into-an-online-suicide-discussion-forum-and-its-compliance-with-duties-to-protect-its-users-from-illegal-content) | Case opened 9 April 2025; public update 20 July 2026 | Regulatory chronology. Ofcom says it chose not to name the provider and forum in its public material. |
| S02 | [Ofcom Confirmation Decision (PDF)](https://www.ofcom.org.uk/siteassets/resources/documents/enforcement/2026/confirmation-decision-investigation-into-an-online-suicide-discussion-forum.pdf?v=418261) | Decision 13 May 2026; non-confidential version published 22 May 2026 | Primary decision. Provider/service identifiers are redacted. See the reading notes for the relevant passages. |
| S03 | [Ofcom £950,000 penalty announcement](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/ofcom-fines-online-suicide-forum-950000) | 13 May 2026 | Regulator's public summary of the penalty. It does not name the domain assessed by Elarumi. |
| S04 | [Ofcom investigation and enforcement-powers update](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/online-suicide-forum-investigation-and-review-of-enforcement-powers) | 20 July 2026; page updated 17 August 2026 | Later public context, including access restrictions affecting the vast majority of UK users, subject to limited exceptions. It does not identify the domain. |

## Public technical and historical source families

| Case ID | Public locator / record | Collection or relevant date | What it supports | Limitation |
|---|---|---|---|---|
| S05 | [Verisign .net RDAP](https://rdap.verisign.com/net/v1/domain/sanctioned-suicide.net) | Reviewed 28 November 2026 | Public registration response for the .net domain. | Registry data does not identify the website operator. |
| S06 | [Verisign .com RDAP](https://rdap.verisign.com/com/v1/domain/sanctioned-suicide.com) | Reviewed 29 November 2026 | Public registration response for the separate .com lead. | Similarity does not establish common ownership or affiliation. |
| S07 | Resolver outputs described in the public report and evidence register | 28–29 November 2026 | Point-in-time DNS observations. | Raw resolver transcripts are not in the public release; DNS answers can vary over time and by resolver. |
| S08 | [Cert Spotter](https://sslmate.com/certspotter/) and public Certificate Transparency records | Certificate validity 22 November 2026–20 February 2027 | Certificate and hostname correspondence described in the report. | Certificate records do not identify an operator. |
| S09 | [Internet Archive](https://web.archive.org/) and [Wayback CDX documentation](https://github.com/internetarchive/wayback/tree/master/wayback-cdx-server) | Captures reviewed from 2023–2026 | Historical snapshots and archive-index metadata. | Capture counts do not measure users, posts or activity. |
| S10 | Historical policy-page snapshots retrieved through the Internet Archive | 26 January 2023; cookie page 10 February 2023 | Historical policy wording. | Snapshots do not establish current policy or actual enforcement. |

## Non-public / investigator-held source families

| Case ID | Source family | Public-release status | Important limitation |
|---|---|---|---|
| S11 | SpiderFoot CSV export | Raw CSV not publicly released; interpretation is described in the report and export guide. | The reviewed export includes output from an active TCP port-scan module. Automated output is a lead, not proof. |
| S12 | VuiZ / Mnemonic PassiveDNS historical dataset | Full third-party export and exact query locator are not public. | Historical DNS observations do not establish ownership, purpose or affiliation. |
| S13 | Internal integrity manifest and detached SHA-256 records | Complete internal records not publicly released. | Hashes support file-integrity comparison, not truth or authenticity of a claim. |
| S14 | Investigator-held HTTP response and page-text observations | Raw records not publicly released. | The 451 capture's exact date, request path and response metadata are not in the public report; readers cannot independently reproduce that comparison from the public release. |

## How to cite

Use the source IDs above together with the [public evidence register](https://vaevyrr.github.io/sanctioned-suicide-osint/evidence/) and [claim matrix](https://vaevyrr.github.io/sanctioned-suicide-osint/claims/). Cite the original regulator or registry source wherever possible rather than citing only Elarumi's summary.

Do not convert an analytical assessment into a statement attributed to Ofcom. In particular, do not write that Ofcom named sanctioned-suicide.net; the public decision redacts the provider and service identifiers.
