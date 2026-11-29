# Automated production operations

This workflow is deliberately manual and protected. It does not deploy from ordinary pushes or pull requests.

## One-time repository setup (project owner)

Add these GitHub Actions secrets under **Settings → Secrets and variables → Actions**:

- `CLOUDFLARE_API_TOKEN`: API token scoped to the correct Cloudflare account, with permission to deploy this Worker and read/write the named D1 database.
- `CLOUDFLARE_ACCOUNT_ID`: Cloudflare account ID.
- `BACKUP_ENCRYPTION_KEY`: a randomly generated high-entropy key (at least 32 random bytes), stored separately in the team's password manager. Never reuse a Cloudflare/API secret as this password.

The Worker runtime secrets (`ADMIN_TOKEN`, `RATE_LIMIT_SALT`, and optional `DISCORD_WEBHOOK_URL`, `GOOGLE_SHEETS_URL`, `GOOGLE_SHEETS_TOKEN`) must already be configured in Cloudflare. This workflow does not overwrite them.

Create a GitHub Actions environment named `production`. Configure required reviewers if the repository plan/settings support it, and prevent self-review where available. The project owner should control who can approve production operations.

## Run a production operation

1. Open **Actions → Production Worker deployment → Run workflow** on `main`.
2. For the first run, select `run_migrations=true` and `deploy_worker=false`. Enter `DEPLOY_IBSC_PRODUCTION` exactly.
3. The workflow validates source, verifies the exact D1 name/UUID, exports the database, encrypts the export, uploads only the encrypted backup artifact, then applies missing migrations.
4. Keep the encryption key outside GitHub. **Important:** if this repository is public, do not assume workflow artifacts are private; anyone able to access the artifact may obtain the ciphertext. The backup remains protected by the high-entropy encryption key. If the team does not accept storing ciphertext in a public repository's Actions artifacts, do not run the automated migration; take and store the encrypted backup in an approved private location first.
5. After migrations are verified and authentication has passed a staging CPU test, run again with `run_migrations=false`, `deploy_worker=true`, and `confirm_auth_cpu_test=true`.
6. The deployment checks `/health` and confirms `/api/auth/me` returns the expected unauthenticated 401 response.

The account migration is guarded: if `applications.account_id` already exists, the workflow verifies the related authentication tables and skips migration 0003. If it detects a partial/inconsistent migration, it stops instead of guessing.

## Important launch gate

The account code derives PBKDF2-SHA256 password hashes using 310,000 iterations. This may exceed the CPU time available to a Cloudflare Workers Free request. Test registration and login on a staging Worker/database under the same plan and verify CPU usage before approving public deployment. The workflow intentionally blocks Worker deployment unless the staging CPU test is explicitly confirmed.

The website's Pages deployment is separate from this Worker workflow. Do not announce recruitment as open until the production Worker is deployed, account registration/login and a synthetic application have been tested end-to-end, and the owner has checked Discord and Google Sheets sync. Do not run synthetic tests with real applicant data.

## Data handling

D1 exports contain applicant personal information. The workflow encrypts the export before uploading it; the raw SQL exists only temporarily on the runner and is removed after encryption. Encrypted artifacts expire after seven days. This is a short-term pre-migration recovery copy, not a long-term backup policy. Keep a separately managed encrypted backup and perform restore drills as described in [OPERATIONS.md](../worker/OPERATIONS.md).
