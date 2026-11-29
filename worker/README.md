# Elarumi Investigates — application service

This folder contains the Cloudflare Worker and D1 schema for the on-site volunteer application form.

The public application form and the noindex recruitment dashboard are hosted on GitHub Pages. The Worker is the private server-side API; applicants do not navigate away from the website.

## Prerequisites

- A Cloudflare account with Workers and D1 available.
- Node.js and npm on the deployment machine.
- Wrangler CLI (the commands below use `npx wrangler`).

The free tier is suitable for a small volunteer recruitment workflow, subject to Cloudflare's daily usage limits. Check the current [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) and [D1 limits and pricing](https://developers.cloudflare.com/d1/platform/limits/) before launch.

## 1. Confirm and initialise the D1 database

Do not create another database if the project owner has already created the intended one. The Cloudflare D1 database reported for this project is named `ibsc-applications` with ID `4a2c5c70-db2d-41f0-9faf-235c176eb33a`; the owner must confirm that it belongs to this Worker before changing `worker/wrangler.toml`.

The repository includes a manual [D1 configuration updater](../.github/workflows/update-d1-config.yml). Run it first with `apply=false` to preview the change. Only apply it after the project owner confirms the exact database name and ID. The updater changes Wrangler configuration; it does not create, delete or modify the Cloudflare database itself.

After the correct D1 database is confirmed and the Wrangler configuration points to it, initialise the schema from the `worker/` directory:

```sh
npx wrangler d1 execute <CONFIRMED_D1_DATABASE_NAME> --remote --file=schema.sql
npx wrangler d1 execute <CONFIRMED_D1_DATABASE_NAME> --remote --file=migrations/0002_admin_audit.sql
npx wrangler d1 execute <CONFIRMED_D1_DATABASE_NAME> --remote --file=migrations/0003_accounts.sql
```

Replace the placeholder with the exact confirmed database name. The base schema and audit migration use `IF NOT EXISTS`; the account migration includes a one-time `ALTER TABLE` and must be applied only once. Do not re-run it after it succeeds. Do not run these commands against an unconfirmed production database.

## 2. Configure secrets

Generate a long random administrator key and a separate random rate-limit salt locally. Do not commit either value or send it in Discord.

```sh
openssl rand -hex 32
openssl rand -hex 32
```

From the `worker` directory, set them as Worker secrets:

```sh
npx wrangler secret put ADMIN_TOKEN
npx wrangler secret put RATE_LIMIT_SALT
```

If Discord notifications are wanted, create a webhook in a private recruitment channel and set it as a secret:

```sh
npx wrangler secret put DISCORD_WEBHOOK_URL
```

The webhook should only be accessible to authorised recruitment staff. Never put its URL in website JavaScript or public repository files.

## 3. Deploy the Worker

From the `worker` directory:

```sh
npx wrangler deploy
```

The deployment output provides the Worker URL, normally ending in `.workers.dev`.

## 4. Connect the website

Confirm the API base URL in both files matches the deployed Worker URL (without a trailing slash):

- `docs/apply.md` — `data-api-base` on the application form.
- `docs/admin.md` — `data-api-base` on the recruitment dashboard. The current file is set to `https://elarumi-investigates-applications.xenny8992.workers.dev`; change it if the actual deployment uses a different Worker URL.

The Worker currently allows the GitHub Pages origin `https://vaevyrr.github.io`. The page path is `/sanctioned-suicide-osint`; the browser origin itself does not include that path.

Commit the two URL changes. GitHub Pages will then deploy the form and dashboard.

## 5. Verify before opening applications

1. Open the Worker `/health` endpoint and confirm it returns `{"ok":true}`.
2. Submit a test application using a test Discord account.
3. Confirm the record appears in `/admin/` after entering the administrator key.
4. Test status changes and reviewer notes.
5. Confirm the Discord message contains only the application reference, selected roles, availability and status.
6. Test invalid input, a wrong admin key, and the daily submission limit.
7. Delete test applications before public launch.

## Operations and recovery

See [OPERATIONS.md](OPERATIONS.md) for the encrypted manual D1 backup procedure, restore drills, retention reviews and secret-rotation incident checklist. Backups contain personal applicant information and must never be committed to the repository or uploaded as public CI artifacts.

## Security and operational notes

- Applicant/team authentication is documented in [AUTHENTICATION.md](AUTHENTICATION.md). Apply migration 0003 before deploying that Worker version. Email verification and self-service password reset remain unavailable until an outbound email provider is configured.
- The admin key is a bearer credential. Anyone who obtains it can view applications and update review records. Keep it private, use a password manager, and rotate it if exposed.
- The dashboard does not store the key in local storage; it remains in page memory until sign-out or page close.
- Application records are private in D1. Do not expose the D1 database ID as a credential; it is configuration, not authentication.
- The form uses a honeypot and a daily per-IP limit. The rate-limit table stores a salted one-way hash rather than the raw IP address.
- Discord receives a minimal notification, not the application contents.
- Review applications only from a trusted device and network. Do not share screenshots or exports publicly.
- The dashboard supports viewing/filtering, status updates, private notes, an administrative audit log, manual Google Sheets sync retry, team-account approval and administrator-only individual deletion. Applicant accounts can view their own application references and statuses. It does not provide CSV export or automatic scheduled purging. Review the retention schedule in `docs/privacy.md` and carry out periodic manual reviews.
- The audit log records actions, references, timestamps and a reviewer-entered label. Because the service currently uses one shared `ADMIN_TOKEN`, reviewer labels are not independently authenticated and must not be treated as proof of an individual's identity.
- Apply the audit-table migration to the correct D1 database before deploying the updated Worker. From the `worker/` directory, run:

  ```sh
  npx wrangler d1 execute <CONFIRMED_D1_DATABASE_NAME> --remote --file=migrations/0002_admin_audit.sql
  ```

  Replace the placeholder with the database confirmed by the project owner. The migration is safe to re-run because it uses `IF NOT EXISTS`.
- The application page remains disabled until the Worker URL is configured. Do not announce that applications are open until the end-to-end test is complete.
