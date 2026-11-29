# Report 001 — Initial Reconnaissance

**Collection date:** November 28, 2026  
**Target:** `sanctioned-suicide.net`  
**Tool:** SpiderFoot  
**Inputs:** SpiderFoot CSV export and WHOIS/DNS output supplied during the investigation.

## Executive summary

The SpiderFoot export contained 511 observations from 27 modules and 40 observation types. The scan identified eight hostnames, Cloudflare-proxied DNS addresses, mail-related DNS records, TLS certificate observations, HTTP 403 Cloudflare challenge responses, filtering-service classifications, and automated external references.

The scan did **not** identify the origin server or verify ownership of associated domains/accounts. Automated observations require corroboration.

## Scan totals

- Observations: 511
- Modules: 27
- Observation types: 40

Most frequent observation types:

| Type | Count |
|---|---:|
| CO_HOSTED_SITE | 288 |
| BLACKLISTED_INTERNET_NAME | 24 |
| SSL_CERTIFICATE_RAW | 22 |
| LINKED_URL_INTERNAL | 19 |
| IPV6_ADDRESS | 16 |
| IP_ADDRESS | 16 |
| WEBSERVER_STRANGEHEADER | 14 |
| INTERNET_NAME | 12 |

## Domain registration

- Domain: `SANCTIONED-SUICIDE.NET`
- Registry Domain ID: `2587785929_DOMAIN_NET-VRSN`
- Registrar: Cloudflare, Inc.
- Created: 2021-01-28 21:30:02 UTC
- Expiration: 2027-01-28 21:30:02 UTC
- Updated records supplied: 2025-12-29 and 2026-01-04
- Status: `clientTransferProhibited`
- Nameservers: `louis.ns.cloudflare.com`, `zara.ns.cloudflare.com`
- DNSSEC: signed delegation
- Registrant: redacted
- WHOIS state/province field: NM; this does not establish an individual's residence.

## DNS observations

**A records**
- `172.67.176.155`
- `104.21.83.133`

**AAAA records**
- `2606:4700:3036::ac43:b09b`
- `2606:4700:3036::6815:5385`

**MX**
- `10 mx.yandex.net.`

**TXT**
- `google-site-verification=vNsjgAJaDuNqxmlKh1aNw0SJz8y9SGpfQ-OeDbLPbWQ`
- `v=spf1 include:_spf.mx.cloudflare.net include:_spf.yandex.net ~all`
- `yandex-verification: bc84ee5c1041695a`
- `google-site-verification=Pblvb-lVYtOQeRoIZxcZ9uwT0oWt4PvncakSsBQfc5g`

The observed IP addresses are Cloudflare edge infrastructure (ASN AS13335), not confirmed origin-server addresses.

## Hostnames discovered

1. `sanctioned-suicide.net`
2. `www.sanctioned-suicide.net`
3. `chat.sanctioned-suicide.net`
4. `data.sanctioned-suicide.net`
5. `dev.sanctioned-suicide.net`
6. `dev2.sanctioned-suicide.net`
7. `i.sanctioned-suicide.net`
8. `test.sanctioned-suicide.net`

All resolved to the same Cloudflare IPs in the scan. The labels do not establish the purpose or active status of each hostname. A URLScan observation reportedly returned 404 for `data.sanctioned-suicide.net` on 2026-11-20.

## HTTP observations

All eight hostnames returned HTTP 403 in SpiderFoot. The captured title was `Just a moment...` and response headers included `cf-mitigated: challenge`. The scan therefore did not retrieve or characterize the underlying application/origin response.

## Port observations

The existing SpiderFoot `sfp_portscan_tcp` module reported ports 80, 443, and 8080 on `104.21.83.133`. This is a Cloudflare edge address; these results must not be represented as confirmed origin-server ports. The export therefore includes active scan output and is not exclusively passive.

## TLS observations

The export contained 22 `SSL_CERTIFICATE_RAW` observations and 23 observations from `sfp_crt`. Certificate issuers included Let's Encrypt, Google Trust Services, and Sectigo.

Examples in the supplied results:
- 2021-06-22 to 2021-09-20: `*.sanctioned-suicide.net`, Let's Encrypt R3.
- 2023-01-02 to 2023-04-02: `*.sanctioned-suicide.net`, Let's Encrypt E1.
- 2024-04-19 to 2024-07-18: `sanctioned-suicide.net`, Google Trust Services GTS CA 1P5.

Wildcard certificates demonstrate certificate coverage, not proof that every covered hostname was actively used.

## Filtering and threat intelligence

There were 24 `BLACKLISTED_INTERNET_NAME` observations: three DNS filtering services across eight hostnames:
- AdGuard Family Filter
- CleanBrowsing DNS Adult
- OpenDNS Adult

These are content-category filtering results, not proof of malware or malicious activity.

Maltiverse returned `MALICIOUS_IPADDR` observations for the two shared Cloudflare IPs. The underlying reports were described as old phishing reports from 2020–2021, alongside later benign/whitelist entries. Because these are shared Cloudflare addresses, they cannot be attributed to this domain from these observations.

## External references and similar domains

The `sfp_accounts` module returned:
- Internet Archive search URL: `https://archive.org/search.php?query=sanctioned-suicide`
- Tumblr URL: `https://www.tumblr.com/sanctioned-suicide`

These are automated matches, not verified operator accounts.

A TLD search returned `sanctioned-suicide.com`. Common ownership or affiliation has not been established.

## Module counts

| Module | Observations |
|---|---:|
| sfp_robtex | 190 |
| sfp_hackertarget | 100 |
| sfp_spider | 48 |
| sfp_dnsresolve | 36 |
| sfp_crt | 23 |
| sfp_duckduckgo | 15 |
| sfp_strangeheaders | 14 |
| sfp_dnsraw | 14 |
| sfp_urlscan | 10 |
| sfp_cleanbrowsing | 8 |
| sfp_adguard_dns | 8 |
| sfp_opendns | 8 |
| sfp_dnsbrute | 7 |
| sfp_webserver | 6 |
| sfp_maltiverse | 4 |
| sfp_portscan_tcp | 3 |
| sfp_accounts | 3 |
| SpiderFoot UI | 2 |
| sfp_whois | 2 |
| sfp_hosting | 2 |
| sfp_names | 2 |
| sfp_ripe | 1 |
| sfp_countryname | 1 |
| sfp_webanalytics | 1 |
| sfp_pageinfo | 1 |
| sfp_tldsearch | 1 |
| sfp_similar | 1 |

## Conclusions and limitations

The strongest findings are the registration metadata, DNS records, observed hostname set, and Cloudflare challenge responses as recorded at scan time. The scan does not establish origin infrastructure, private operator identity, ownership links between similarly named domains, or malicious conduct by the target.

## Follow-up priorities

1. Preserve the original CSV and record its SHA-256 hash and collection timestamp.
2. Review individual rows for exact source URLs, timestamps, and raw certificate details.
3. Compare historical DNS and certificate records using independent public sources.
4. Review primary corporate and regulatory documents before making claims about entities or enforcement.
5. Keep automated matches clearly labeled until independently corroborated.
