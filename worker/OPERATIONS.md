# Application service operations: backup, recovery and retention

This runbook is for the project owner and authorised application administrators. Application exports contain personal information. Never commit them to GitHub, attach them to public issues, or store them in a shared/unrestricted folder.

## Manual encrypted D1 backup

Run from the `worker/` directory after confirming the production D1 database name:

```sh
DB_NAME="<CONFIRMED_D1_DATABASE_NAME>"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
npx wrangler d1 export "$DB_NAME" --remote --output="applications-$STAMP.sql"
openssl enc -aes-256-cbc -pbkdf2 -salt -in "applications-$STAMP.sql" -out "applications-$STAMP.sql.enc"
rm -f "applications-$STAMP.sql"
```

OpenSSL prompts for an encryption password. Use a unique password stored in the team's approved password manager, not in the same folder as the backup. Keep the encrypted file in a private location with access limited to the project owner and designated recovery custodian. Do not upload it to the public repository or a public GitHub Actions artifact.

A sensible starting schedule is a backup before any schema change and at least weekly while applications are open. The owner should adjust this schedule to the actual volume and risk. Verify that the encrypted file exists and has a non-zero size after every export.

## Restore drill

Prefer restoring into a newly created, empty recovery D1 database rather than overwriting the live database.

```sh
openssl enc -d -aes-256-cbc -pbkdf2 -in "applications-BACKUP.sql.enc" -out "applications-restore.sql"
npx wrangler d1 execute <RECOVERY_D1_DATABASE_NAME> --remote --file="applications-restore.sql"
```

Use the password prompt. Verify the restored application count, a small number of expected references, status values and the audit table. Do not display applicant contents in terminal recordings or screenshots. After verification, remove the decrypted SQL file and any temporary copies. Deleting a file from flash storage is not a guarantee of forensic erasure; keep backups and temporary files on an encrypted device/storage volume from the start. Record the drill date and result without recording applicant details.

A restore drill must not point at the production database. A backup is not considered reliable until a restore has been tested.

## Retention and deletion

- Review open/pending applications at least every 12 months.
- Under the proposed schedule in the privacy notice, delete closed/declined/withdrawn applications within 12 months of the final decision unless a documented exception applies.
- Review accepted contributors' application records when their role ends.
- Use the dashboard's individual delete control. It removes the D1 record and asks the Sheets receiver to remove its matching row.
- If the dashboard warns that spreadsheet deletion could not be confirmed, check the private spreadsheet and remove the matching row manually.
- The audit log retains the reference, action, reviewer label and timestamp, not the deleted application text. It is operational metadata and must also be reviewed periodically.

The schedule in the privacy notice is proposed for owner approval. Do not open recruitment until the project owner has confirmed that the published retention wording reflects the team's actual process.

## Incident response

If the admin key, Sheets shared secret or Apps Script deployment URL is exposed:
1. Restrict access to the affected service immediately.
2. Rotate the exposed secret in Cloudflare or Apps Script.
3. Update the paired secret on the other side of the integration.
4. Redeploy the Worker if its secret configuration changed.
5. Review Cloudflare Worker logs and the audit log for unexpected activity.
6. Record the incident and notify affected people where required.

Do not put secrets, applicant data or decrypted database exports into GitHub issues or commit history.
