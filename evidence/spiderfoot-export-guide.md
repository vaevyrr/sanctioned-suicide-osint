# SpiderFoot CSV Export — Reader's Guide and Findings

## What this file represents

This report documents the SpiderFoot CSV export supplied for this investigation. The export contains **511 rows (observations)** and six columns. It was generated on **2026-11-28**, with observation timestamps spanning **17:40:58–18:01:58** (as recorded in the CSV). The scan was run against the public domain `sanctioned-suicide.net`.

This is an automated OSINT collection containing passive data-source modules and output from an active TCP port-scan module (`sfp_portscan_tcp`). The export is therefore not exclusively passive. The port results were against a Cloudflare edge IP, not a confirmed origin server; no further active port scanning was performed during the later review. A row is an observation returned by a module, not automatically a verified fact about the site's operators, users, physical location, or origin infrastructure.

## CSV fields

| Column | Meaning |
|---|---|
| `Updated` | Time SpiderFoot recorded or updated the observation. |
| `Type` | SpiderFoot data/entity type, such as `IP_ADDRESS`, `DOMAIN_WHOIS`, or `CO_HOSTED_SITE`. |
| `Module` | SpiderFoot module that produced the observation. |
| `Source` | Entity or value the module used as the source for the observation. |
| `F/P` | False-positive flag as exported by SpiderFoot. Every row in this export is `0`; this does **not** mean the observation was independently verified. |
| `Data` | The returned value or, for some types, a larger text block such as WHOIS output or certificate data. |

## Scan volume

- **511** total observations.
- **27** producing modules.
- **40** distinct observation types.
- The largest observation categories were:
  - `CO_HOSTED_SITE`: 288
  - `BLACKLISTED_INTERNET_NAME`: 24
  - `SSL_CERTIFICATE_RAW`: 22
  - `LINKED_URL_INTERNAL`: 19
  - `IPV6_ADDRESS`: 16
  - `IP_ADDRESS`: 16
  - `WEBSERVER_STRANGEHEADER`: 14
  - `INTERNET_NAME`: 12

The large co-hosted-site count is mostly a list of other domains associated with the same shared hosting/edge IP observations. It should not be read as 288 confirmed partner sites, related communities, or entities controlled by the target.

## Main findings and how to interpret them

### 1. Domain registration

The WHOIS record in the export identifies:
- Domain: `SANCTIONED-SUICIDE.NET`
- Registrar: Cloudflare, Inc.
- Creation: `2021-01-28T21:30:02Z`
- Expiration shown: `2027-01-28T21:30:02Z`
- Nameservers: `louis.ns.cloudflare.com` and `zara.ns.cloudflare.com`
- Status: `clientTransferProhibited`
- DNSSEC: signed delegation

Registrant details are redacted. The country/state fields in a redacted registration record are not proof of an operator's identity or actual location.

### 2. DNS and hosting

The export associates the domain with these IPv4 addresses:
- `172.67.176.155`
- `104.21.83.133`

And IPv6 addresses:
- `2606:4700:3036::ac43:b09b`
- `2606:4700:3036::6815:5385`

The observed addresses belong to Cloudflare's shared edge network (AS13335). They are not confirmed origin-server addresses. Do not attribute services, other hosted domains, or historical reputation attached to these shared IPs directly to the target without independent evidence.

The scan also observed the MX host `mx.yandex.net` and SPF/verification TXT records. These records indicate configured DNS/email-related services, not who operates the site.

### 3. Observed hostnames

The scan identified these names:
- `sanctioned-suicide.net`
- `www.sanctioned-suicide.net`
- `chat.sanctioned-suicide.net`
- `data.sanctioned-suicide.net`
- `dev.sanctioned-suicide.net`
- `dev2.sanctioned-suicide.net`
- `i.sanctioned-suicide.net`
- `test.sanctioned-suicide.net`

The hostnames resolved through the same Cloudflare edge infrastructure in this scan. A hostname appearing in DNS or a third-party dataset does not establish that it currently hosts a working application or reveal its purpose. One URLScan observation reported a 404 for `data.sanctioned-suicide.net` on 2026-11-20.

### 4. HTTP observations and access limits

SpiderFoot's web checks encountered HTTP **403** responses and Cloudflare challenge behavior (including a `cf-mitigated: challenge` header and a “Just a moment...” page). The scan therefore did not retrieve the underlying application content. This is an access limitation, not evidence that the site is offline or malicious.

The port-scan observations for 80, 443, and 8080 were made against a Cloudflare edge IP. They do not establish that those ports are open on the site's origin server.

### 5. TLS/certificates

The export contains 22 raw certificate observations and 23 certificate-transparency module observations. Issuers seen include Let's Encrypt, Google Trust Services, and Sectigo. Historical certificates included wildcard names such as `*.sanctioned-suicide.net`.

Certificate-transparency records show that certificates were issued for names; they do not prove that every covered hostname was live, used, or controlled in a particular way at the time of this scan.

### 6. DNS/content filtering classifications

The scan recorded blacklist/filter observations for the domain and hostnames through:
- AdGuard Family Filter
- CleanBrowsing DNS Adult
- OpenDNS Adult

These are content-category/filtering classifications. They are not malware verdicts and do not establish criminality, operator identity, or malicious technical activity.

### 7. Threat-intelligence observations

Maltiverse returned a malicious-IP classification for Cloudflare edge IP observations, based on historical reports. Because Cloudflare addresses are shared by many customers, an IP-level reputation hit is not proof that the target domain caused the reported activity. Historical phishing reports associated with shared edge infrastructure must be treated as weak contextual leads only.

### 8. Automated external associations

The `sfp_accounts` module returned search-style references including an Internet Archive query and a Tumblr URL containing the target name. These are automated matches, not verified official accounts or proof of ownership.

The scan also surfaced `sanctioned-suicide.com` as a similar domain/TLD lead. Similar naming alone does not establish common ownership or affiliation.

## Module distribution

| Module | Rows |
|---|---:|
| `sfp_robtex` | 190 |
| `sfp_hackertarget` | 100 |
| `sfp_spider` | 48 |
| `sfp_dnsresolve` | 36 |
| `sfp_crt` | 23 |
| `sfp_duckduckgo` | 15 |
| `sfp_strangeheaders` | 14 |
| `sfp_dnsraw` | 14 |
| `sfp_urlscan` | 10 |
| `sfp_cleanbrowsing` | 8 |
| `sfp_adguard_dns` | 8 |
| `sfp_opendns` | 8 |
| `sfp_dnsbrute` | 7 |
| `sfp_webserver` | 6 |
| `sfp_maltiverse` | 4 |
| `sfp_portscan_tcp` | 3 |
| `sfp_accounts` | 3 |
| `SpiderFoot UI` | 2 |
| `sfp_whois` | 2 |
| `sfp_hosting` | 2 |
| `sfp_names` | 2 |
| `sfp_ripe` | 1 |
| `sfp_countryname` | 1 |
| `sfp_webanalytics` | 1 |
| `sfp_pageinfo` | 1 |
| `sfp_tldsearch` | 1 |
| `sfp_similar` | 1 |

## Reliability and caveats

1. **Automated output needs validation.** SpiderFoot aggregates third-party sources that can be stale, incomplete, duplicated, or wrong.
2. **Rows are not unique facts.** The same hostname, address, or certificate may appear multiple times through different modules or sources.
3. **Shared infrastructure weakens attribution.** Cloudflare edge IPs and co-hosted-site results must not be treated as origin infrastructure or ownership evidence.
4. **Historical data is not current-state proof.** Certificate, URLScan, reputation, and archive observations may describe past states.
5. **No private-user conclusions.** This export does not establish the identity, location, or personal details of forum members or moderators.
6. **No origin discovery was established.** The scan's results do not provide a verified origin IP.
7. **The scan did not bypass protections.** Cloudflare challenge responses limited content collection; no attempt was made to defeat access controls.

## Recommended next steps

- Preserve the original CSV unchanged and record its SHA-256 hash in the evidence log.
- If repeating the scan, record the SpiderFoot version, scan settings, target, start/end times, and enabled modules.
- Independently verify material claims using authoritative public sources and record the date and exact source.
- Keep observations, interpretations, and unverified leads clearly separated.
- Do not attempt to identify private forum users, access accounts, bypass Cloudflare, or probe non-public systems.

## Scope

This repository documents public-source research about domain infrastructure and public records. It is not a dossier on private individuals, and it does not contain or reproduce suicide instructions.
