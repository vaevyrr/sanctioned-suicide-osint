---
layout: page
title: "Claim-to-Evidence Matrix"
description: "A transparent map between key SS-2026-001 propositions, public source references, confidence and unresolved limitations."
permalink: /claims/
---

## How to use this matrix

Each row states a specific proposition, the evidence family relevant to it and what the evidence does **not** establish. The matrix is an editorial navigation aid, not a substitute for the source documents or the full report.

Confidence applies only to the exact proposition in that row. It must not be transferred to a neighbouring claim.

## Key propositions

<div markdown="1" class="table-explorer" data-table-explorer="claims">

<label class="explorer-search">Filter propositions
<input type="search" data-table-filter placeholder="Search claim IDs, propositions, evidence or limitations…" autocomplete="off"></label>
<p class="explorer-status" role="status" aria-live="polite">10 public propositions.</p>

| ID | Proposition | Relevant evidence | Assessment | What remains unproven |
|---|---|---|---|---|
| C01 | The public Ofcom decision concerns an online suicide discussion service and records regulatory action. | S01–S03 | Directly documented by primary regulatory sources. | The redacted public decision does not identify the provider or service by domain. |
| C02 | The access-restriction wording described in the Ofcom decision is distinctive and was recorded in investigator-held material for sanctioned-suicide.net. | S02 and S14 | Strong circumstantial correspondence as assessed by the investigator; the specific comparison is not independently reproducible from the public release. | The exact capture date, request path and response metadata are not published. The separate live requests described in the report received 403 Cloudflare challenges, not the 451 wording. The comparison does not establish who implemented the restriction or prove Ofcom's target identity. |
| C03 | The Cloudflare nameserver pair discussed in the regulatory technical comparison corresponds with the nameservers recorded for sanctioned-suicide.net. | S02 and S05 | Corroborating technical correspondence. | Shared DNS infrastructure does not establish ownership, control or operator identity. |
| C04 | Taken together, the wording and nameserver correspondences support a high-confidence circumstantial connection between sanctioned-suicide.net and the redacted service. | S02, S05, S07 and S14 | High-confidence circumstantial assessment—not direct identification. | Ofcom has not explicitly named the domain in the public decision; the 451 wording comparison relies on an unreleased capture with incomplete public collection metadata; the conclusion remains analytical. |
| C05 | Public registration and DNS records provide point-in-time technical information about sanctioned-suicide.net. | S05, S07 | Directly observable within the dated records reviewed. | They do not reveal the website operator, origin server or a person's identity. |
| C06 | The separate sanctioned-suicide.com domain has records consistent with domain parking or sales infrastructure at the time assessed. | S06, S07 and S12 | Consistent with the available observations. | This does not establish the domain's owner, purpose over time, or any relationship with the .net domain. |
| C07 | Archived policy pages contain historical statements about prohibited content. | S09–S10 | Directly documented in the archived snapshots reviewed. | Historical wording does not prove current policy, moderation practice or enforcement. |
| C08 | The SpiderFoot export contains automated results, including active TCP scan module output. | S11 and the existing case export | Documented in the reviewed export as described in the report. | Automated output is not proof of service ownership, vulnerability, identity or wrongdoing. |
| C09 | The evidence reviewed does not establish the identity of the website operator. | S01–S14 and the report's release boundaries | Not established. | No identity conclusion should be inferred from infrastructure, registration proxies or automated matches. |
| C10 | The evidence reviewed does not establish common ownership or control of the .net and .com domains. | S05–S07, S12 | Not established. | Similar names or historical DNS overlap are insufficient to prove a relationship. |

</div>

## Evidence labels

- **Directly documented:** the source itself states or displays the relevant fact.
- **Corroborating correspondence:** separate observations align, but do not amount to direct identification.
- **High-confidence circumstantial:** multiple distinctive indicators support a proposition while a direct chain remains absent.
- **Consistent with:** an explanation fits observations, but alternatives remain.
- **Not established:** the reviewed evidence does not support a reliable conclusion.

## Important interpretation boundary

The report's principal attribution assessment is **high-confidence circumstantial**, not an explicit identification by Ofcom. The operator's identity and any common ownership or control between the .net and .com domains remain unestablished.

The evidence register lists the public locators and release boundaries. See the [full report]({{ '/report/' | relative_url }}), [source directory]({{ '/sources/' | relative_url }}) and [methodology]({{ '/methodology/' | relative_url }}).

*In OSINT, “these two things look related” is a starting point for checking—not the finish line, not a name tag, and definitely not a courtroom verdict.*
