# Authentication upgrade — deployment notes

This migration adds password-based applicant accounts, seven-day opaque sessions, applicant application tracking and administrator approval for team-account requests.

## Important limitations before public launch

- Email addresses are collected but **not verified**. No outbound email provider is configured in this repository. Do not describe accounts as email-verified.
- Self-service password reset is not enabled because there is no verified email delivery channel. An administrator must arrange a secure recovery process; never ask users to send passwords.
- Team registration creates a pending request. Only an administrator using the existing private ADMIN can approve, reject or suspend a team account.
- The existing reviewer dashboard still uses the shared ADMIN. Team accounts are approval-gated identities, not yet an alternative reviewer-dashboard credential.
- JSON write endpoints require an `application/json` Content-Type and enforce a 12 KiB streamed body limit, including requests without a trustworthy Content-Length header.
- The administrator-key comparison helper reduces straightforward early-exit comparisons but is not guaranteed constant-time by the JavaScript runtime; do not treat it as a cryptographic timing guarantee.
- The browser holds bearer session tokens in JavaScript memory only. A page refresh requires signing in again. The account portal clears any legacy `sessionStorage` token written by older versions and does not persist new tokens.
- The GitHub Pages origin and Worker are cross-origin. The API uses bearer tokens, not cookies, to avoid third-party-cookie and CSRF problems. All authenticated requests must use HTTPS.

## Migration

After the project owner confirms the intended D1 database, run from worker/:

```sh
npx wrangler d1 execute <CONFIRMED_D1_DATABASE_NAME> --remote --file=migrations/0003_accounts.sql
```

Do not run against an unconfirmed database. Existing applications remain intact; their account_id is NULL and they will not appear in applicant portals. The migration is one-time because it adds a column; do not run it a second time.

## Safe deployment order

The application page now requires an applicant session. To avoid breaking submissions during cutover, the project owner must:
1. Confirm the correct D1 database and update `worker/wrangler.toml` using the reviewed D1 configuration workflow.
2. Back up the confirmed D1 database.
3. Apply the base schema/missing existing migrations as appropriate, then apply `0003_accounts.sql` exactly once.
4. Deploy the Worker from this feature branch with the existing secrets configured.
5. Verify `/health`, applicant registration/login, team pending approval, applicant-only application access, reviewer login, and account status tracking.
6. Only then merge/deploy the GitHub Pages changes.

Do not deploy the GitHub Pages form changes before the Worker and D1 migration are ready: the new form requires an authenticated applicant session.

## New Worker secrets

No new secrets are required. Existing ADMIN and RATE_LIMIT_SALT are reused. Apply migration before deploying the Worker.

## Free-tier performance check

Cloudflare Workers Free currently has a 10 ms CPU-time limit per request. Password derivation uses Web Crypto PBKDF2 with 310,000 iterations; measure a real registration and login on the deployed Worker and inspect Worker CPU-time metrics before opening registration publicly. If it consistently exceeds the Free limit, do not weaken the password hash silently or upgrade to a paid plan without approval; pause launch and choose an authentication design that fits the free-tier budget.

## Automated regression tests

Run `node --test --experimental-default-type=module worker/test/auth-hardening.test.js` from the repository root. These tests cover JSON media type enforcement, streamed body size limits, JSON object validation and the administrator comparison helper. They do not replace integration tests against a deployed Worker and D1 database.

## Test checklist

1. Register an applicant account and sign in.
2. Confirm the account can only see its own application references/status.
3. Submit a test application while signed in; verify account_id is populated.
4. Register a team account; confirm login is blocked while pending.
5. Approve the team request with the administrator endpoint and verify sign-in succeeds.
6. Verify wrong passwords, invalid input, repeated login attempts, expired sessions and logout.
7. Confirm password hashes and salts, not plaintext passwords, are stored in D1.
8. Confirm no session token is written to browser storage or logs.
