# Public feedback and newsletter API contract

This document is the integration contract for the Cloudflare Worker maintainer. The public GitHub Pages frontend is intentionally disabled until the Worker implements and tests these routes. Do not expose private feedback, subscriber addresses, confirmation tokens or unsubscribe tokens through public endpoints.

Allowed browser origin: `https://vaevyrr.github.io`.

## 1. Feedback

### POST `/api/feedback`

JSON body:
- `category`: one of `Website issue`, `Accessibility`, `Suggestion`, `Reader experience`, `Other`.
- `message`: required string, maximum 3,000 characters.
- `email`: optional valid email, maximum 254 characters.
- `privacy_acknowledged`: must be boolean `true`.
- `website`: honeypot; if non-empty, quietly return a generic success without storing.

Return HTTP 201 with `{ "ok": true, "message": "Thank you. Your feedback has been received." }`. Validate all fields server-side, rate-limit submissions, avoid storing raw IP addresses, and store records privately. Never publish feedback automatically. If email is supplied, use it only for a response to that feedback; never add it to the newsletter.

## 2. Newsletter

### POST `/api/newsletter`

JSON body:
- `email`: required valid email, maximum 254 characters.
- `consent`: must be boolean `true`.
- `website`: honeypot; if non-empty, quietly return a generic success without storing.

Use double opt-in. Store a pending subscription and send a confirmation email containing a single-use, time-limited confirmation link. Do not send newsletter messages until the recipient confirms. Responses must not reveal whether an email address is already subscribed. Return a generic success message such as `{ "ok": true, "message": "If the address can be subscribed, a confirmation email will be sent. Please check your inbox." }`.

### GET confirmation link

Implement a single-use, expiring confirmation token. Store only a secure hash of the token. Confirm the pending subscription and show a generic success/failure page without exposing subscriber information.

### POST `/api/newsletter/unsubscribe`

JSON body: `{ "token": "..." }`. Each newsletter email must include an individual unsubscribe link/token. Validate it securely, unsubscribe immediately, and retain only the minimum suppression data needed to prevent accidental re-subscription. Do not require sign-in or a reason.

## 3. Security and operations

- Keep subscriber and feedback records in private D1 tables. Do not expose public list, export, lookup, or admin routes without separate authenticated controls.
- Hash confirmation/unsubscribe tokens at rest; never log tokens or full email addresses unnecessarily.
- Apply server-side validation, request size limits, rate limits, honeypot handling and origin checks.
- Do not put API keys, email provider credentials or secrets in GitHub files or browser JavaScript. Configure secrets in Cloudflare.
- Use a reputable email delivery provider configured by the Cloudflare maintainer. Confirm sender identity and test deliverability before enabling sign-up.
- Document retention and deletion procedures. Provide a way for people to request access, correction or deletion.
- Update the site's privacy notice and confirm the exact data fields, provider and retention before launch.
- Do not claim either feature is live until end-to-end tests pass, including double opt-in, unsubscribe, duplicate sign-up, rate limiting and cross-origin behaviour.
