# Elarumi public forms backend

This is a separate backend for the public feedback form and newsletter. It does not use Cloudflare Workers or the existing applications D1 database.

## Architecture

- Supabase Edge Function: public API endpoint.
- Supabase Postgres: private feedback storage and daily rate-limit counters.
- Brevo: double-opt-in newsletter confirmation and contact list management.
- GitHub Pages: public frontend only.

Newsletter addresses are sent to Brevo's official double-opt-in endpoint and are not copied into the feedback database. Feedback is stored in the private Supabase table. The public API has no read/list endpoint.

## Create and configure services

1. Create a Supabase project at https://database.new.
2. In the Supabase SQL Editor, run the migration in `supabase/migrations/202611290001_public_feedback.sql`.
3. Create a Brevo account. Create a dedicated contact list, a double-opt-in email template, and configure its sender identity.
4. In Brevo, ensure the DOI template uses the confirmation URL parameter and set a redirect destination to the website's newsletter confirmation page.
5. In Supabase Edge Function Secrets, set:
   - `RATE_LIMIT_SALT`: a long random secret (32+ random bytes).
   - `BREVO_API_KEY`: Brevo API key.
   - `BREVO_LIST_ID`: numeric ID of the dedicated newsletter list.
   - `BREVO_DOI_TEMPLATE_ID`: numeric ID of the DOI email template.
   - `BREVO_REDIRECT_URL`: the public post-confirmation destination URL.
6. Deploy the `public-forms` Edge Function from this directory using the Supabase CLI or dashboard-supported deployment workflow. The project config disables JWT verification for this public form endpoint; the function independently enforces the exact website origin, validates input, uses a honeypot and applies a daily limit.
7. Set the Supabase project URL as the API base in the website's feedback and newsletter forms.

## Endpoint

`POST https://PROJECT_REF.supabase.co/functions/v1/public-forms`

Feedback JSON:
```json
{
  "type": "feedback",
  "category": "Accessibility",
  "message": "The page is difficult to navigate using a keyboard.",
  "email": "",
  "privacy_acknowledged": true,
  "website": ""
}
```

Newsletter JSON:
```json
{
  "type": "newsletter",
  "email": "reader@example.com",
  "consent": true,
  "website": ""
}
```

## Security notes

- The Supabase service-role key and Brevo API key must remain in Supabase secrets. Never put them in frontend JavaScript, GitHub Pages, or this repository.
- Do not enable public SELECT access to feedback or rate-limit tables.
- The function stores no raw IP address; it stores a salted daily hash for abuse prevention.
- Feedback is limited to five submissions per hashed source per UTC day.
- Newsletter uses Brevo's double-opt-in workflow. Only confirmed subscribers should receive campaigns; configure each campaign to include a clear unsubscribe link.
- Review data retention and deletion needs before launch. Free Supabase projects may pause after one week of inactivity and do not include automatic backups. See provider pricing and operational limitations.
- This project is not deployed until a Supabase project is created, secrets are set, migration is applied and endpoint is tested.

## Deploy

From this directory, link your Supabase project and deploy the function:

```sh
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase functions deploy public-forms
```

