# Public forms backend migration notice

The feedback and newsletter forms have been moved to a separate Supabase + Brevo backend. This document is retained only as historical context.

**Do not implement these public-form endpoints in the Cloudflare Worker.** The current implementation contract and setup instructions are in backend/README.md, with the Supabase migration and Edge Function under backend/supabase/.

The existing Cloudflare Worker remains separate and may continue to handle contributor applications and its admin dashboard. It is not the storage or email provider for public feedback or newsletter subscriptions.
