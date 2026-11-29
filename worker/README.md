# Elarumi Investigates — application service

This folder contains the Cloudflare Worker and D1 schema for the on-site volunteer application form.

The public application and recruitment dashboard pages remain part of the GitHub Pages site. The Worker is the private server-side API; applicants do not navigate away from the website.

## Prerequisites

- A Cloudflare account with Workers and D1 available.
- Node.js and npm on the deployment machine.
- Wrangler CLI (the commands below use `npx wrangler`).

The free tier is suitable for a small volunteer recruitment workflow, subject to Cloudflare's daily usage limits. Check the current [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) and [D1 limits and pricing](https://developers.cloudflare.com/d1/platform/limits/) before launch.

## 1. Create the D1 database

From the repository root, enter the Worker folder first:

```sh
cd worker
npx wrangler d1 create elarumi-investigates-applications
```

Copy the returned database ID into `worker/wrangler.toml`, replacing `REPLACE_WITH_D1_DATABASE_ID`.

Then, still inside `worker/`, apply the schema:

```sh
npx wrangler d1 execute elarumi-investigates-applications --remote --file=schema.sql
```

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

Replace the placeholder API base URL in both files with the deployed Worker URL (without a trailing slash):

- `docs/apply.md` — `data-api-base` on the application form.
- `docs/admin.md` — `data-api-base` on the recruitment dashboard.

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

## Security and operational notes

- The admin key is a bearer credential. Anyone who obtains it can view applications and update review records. Keep it private, use a password manager, and rotate it if exposed.
- The dashboard does not store the key in local storage; it remains in page memory until sign-out or page close.
- Application records are private in D1. Do not expose the D1 database ID as a credential; it is configuration, not authentication.
- The form uses a honeypot and a daily per-IP limit. The rate-limit table stores a salted one-way hash rather than the raw IP address.
- Discord receives a minimal notification, not the application contents.
- Review applications only from a trusted device and network. Do not share screenshots or exports publicly.
- The current dashboard supports viewing, filtering, status updates and internal notes. It does not yet provide automatic deletion or CSV export; handle retention requests through the authorised database administration process.
- The application page remains disabled until the Worker URL is configured. Do not announce that applications are open until the end-to-end test is complete.
