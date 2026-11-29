# Google Sheets application view

Google Sheets is an optional reviewer-facing copy. Cloudflare D1 remains the primary application store. A failed Sheets request does not undo or reject an application already saved in D1.

## 1. Create the spreadsheet

The project owner should create a Google spreadsheet in an account controlled by the publication/recruitment team. Name it **Elarumi Investigates — Applications**. Keep its General access set to **Restricted** and share it only with authorised recruitment reviewers. Do not enable "Anyone with the link".

Copy the spreadsheet ID from its URL:

`https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`

## 2. Create the Apps Script receiver

In the spreadsheet, open **Extensions → Apps Script**. Replace the editor contents with the code in [google-apps-script.js](google-apps-script.js), then save.

In Apps Script, open **Project Settings → Script Properties → Add script property** and create:

- `SPREADSHEET_ID` — the ID copied from the spreadsheet URL.
- `SHARED_SECRET` — a long random secret. Generate one locally with `openssl rand -hex 32`. Do not commit it or paste it into a public issue.

## 3. Deploy the receiver

Choose **Deploy → New deployment → Web app**:

- Execute as: **Me**
- Who has access: **Anyone**

The web app must be reachable by the Cloudflare Worker. "Anyone" does not make the spreadsheet public: every POST is checked against the shared secret, and the spreadsheet itself remains Restricted. Copy the deployment URL ending in `/exec`.

If Google Workspace policy does not allow an "Anyone" web app, stop here and ask the Workspace administrator for an approved alternative.

## 4. Configure Cloudflare Worker secrets

From the repository's `worker/` directory, set both secrets:

```sh
npx wrangler secret put GOOGLE_SHEETS_URL
npx wrangler secret put GOOGLE_SHEETS_TOKEN
```

For `GOOGLE_SHEETS_URL`, paste the Apps Script deployment URL. For `GOOGLE_SHEETS_TOKEN`, paste the exact same random secret stored as `SHARED_SECRET` in Apps Script.

Then deploy the Worker:

```sh
npx wrangler deploy
```

Do not put the spreadsheet ID, deployment URL or shared secret in website JavaScript or public repository configuration.

## 5. Verify safely

1. Confirm the Worker health endpoint responds.
2. Submit one clearly labelled test application only after the project owner approves the test.
3. Confirm the application exists in D1 and appears once in the private spreadsheet.
4. Confirm the sheet is still Restricted and only authorised reviewers have access.
5. Remove the test record from both systems before opening applications publicly.

The receiver uses the application reference to update an existing row rather than duplicate it if the same request is retried. Applicant text is written as text to reduce spreadsheet-formula injection risk. Reviewer notes are deliberately not copied to Sheets.

## Fields copied

Submitted at, reference, status, Discord username, preferred name, roles, introduction, skills, examples URL, availability, collaboration and standards agreement.

## Important limitation

The integration makes a best-effort copy when an application is submitted and updates the spreadsheet status when a reviewer changes an application's status in the private dashboard. D1 remains the authoritative record if Google is unavailable. Check Worker logs for a "Google Sheets sync failed" or "Google Sheets status sync failed" warning and reconcile from the private admin dashboard/database if one occurs. Do not treat the spreadsheet as a backup or sole record.
