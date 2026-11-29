# Report 002 — SpiderFoot Findings and Interpretation

This document consolidates the observations from the 511-row SpiderFoot export as summarized during the investigation. It is not a replacement for the original CSV.

## Observation distribution

The largest category was `CO_HOSTED_SITE` (288 of 511 rows). This indicates shared hosting/IP associations returned by the data sources; it does not establish common ownership or control.

Other leading categories:
- `BLACKLISTED_INTERNET_NAME`: 24
- `SSL_CERTIFICATE_RAW`: 22
- `LINKED_URL_INTERNAL`: 19
- `IPV6_ADDRESS`: 16
- `IP_ADDRESS`: 16
- `WEBSERVER_STRANGEHEADER`: 14
- `INTERNET_NAME`: 12

## Module distribution

| Module | Count |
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

## Key infrastructure observations

- DNS A records: `172.67.176.155`, `104.21.83.133`.
- DNS AAAA records: `2606:4700:3036::ac43:b09b`, `2606:4700:3036::6815:5385`.
- Cloudflare nameservers: `louis.ns.cloudflare.com`, `zara.ns.cloudflare.com`.
- MX: `mx.yandex.net`.
- ASN associated with the observed edge addresses: Cloudflare AS13335.
- Eight hostnames were discovered; see Report 001.

## HTTP and port observations

SpiderFoot received HTTP 403 Cloudflare challenge responses for the eight hostnames. Port observations 80, 443, and 8080 were made against a Cloudflare edge IP. Neither result reveals the origin server.

## Certificates

The scan included 22 raw certificate observations and 23 certificate-transparency module observations. Issuers included Let's Encrypt, Google Trust Services, and Sectigo. Historical certificate coverage should be independently checked before using it to infer service history.

## Filtering and reputation results

AdGuard Family Filter, CleanBrowsing DNS Adult, and OpenDNS Adult produced hostname filtering classifications. Those classifications concern content filtering, not malware attribution.

Maltiverse reputation flags were associated with shared Cloudflare IPs and older reports. Shared infrastructure makes attribution to the target unreliable without domain-specific evidence.

## Automated associations

Internet Archive and Tumblr URLs were returned by account discovery. They are search/match results only. The similarly named `sanctioned-suicide.com` domain is not proven related.

## Data quality note

The complete raw 511-row CSV was not available to the GitHub connector during this upload. This report preserves the aggregate counts and key findings retained from the prior analysis. Exact row-level data, source fields, timestamps, and all 40 distinct observation types still require the original CSV to be re-uploaded and committed separately after review.
