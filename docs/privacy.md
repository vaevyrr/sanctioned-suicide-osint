---
layout: page
title: "Privacy Notice"
description: "Privacy information for visitors and applicants to the Elarumi Investigates website."
permalink: /privacy/
---

## Scope and hosting

This notice describes the publication's website and contributor application system. The public website is hosted using GitHub Pages. GitHub's infrastructure and privacy practices apply to hosting and delivery; consult the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement).

The application processing service uses Cloudflare Workers and Cloudflare D1. Cloudflare processes application requests and stores submitted application records on behalf of the publication. See the [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/).

## Information applicants provide

The application form may collect:
- Discord username and optional preferred name or alias.
- Roles selected, introduction, skills or experience.
- Optional link to an example of work.
- General availability and preferred collaboration method.
- Confirmation that the applicant agrees to the contributor standards.

Please do not submit passwords, identity documents, home addresses, financial information, private records, sensitive personal information or information about other people.

## Accounts and authentication

Applicants may create an account using a display name, email address and password. Email addresses are currently used as account identifiers and are **not verified** because no outbound email delivery service is configured. Passwords are not stored in plaintext: the service stores a salted PBKDF2-derived password hash. Successful sign-ins create random bearer sessions that expire after seven days. Session tokens are held in the current browser tab's session storage and are cleared on sign-out or when that tab is closed; they are not placed in persistent local storage. Anyone with access to the same active browser tab may be able to use its signed-in session. Keep devices private and sign out on shared devices.

Applicants can see only the application references and statuses linked to their own account. New applications require an active applicant account. One active application per account is permitted at a time. Team account requests remain pending until an administrator approves them. Approved team accounts can review applications; only the administrator key can approve team access or delete application records.

Self-service password reset and email verification are not currently available. If you lose access, contact the project administrator using the published contact channel. Never send your password to anyone.

## How application information is used

Application information is used only to:
- Review an expression of interest and assess suitability for volunteer opportunities.
- Contact the applicant about their application.
- Organise recruitment review and record an application decision.
- Maintain the security and integrity of the application service.

Application records are stored in a private database and are intended to be accessible only to authorised recruitment reviewers. The private dashboard records administrative review changes, deletion events and spreadsheet-sync retries in an audit log. Reviewer labels are entered by the reviewer and are not independently verified; the current system uses a shared administrator key, not individual accounts. If the optional Google Sheets integration is enabled, a copy of the application fields is also sent to a restricted Google spreadsheet to help authorised reviewers organise and filter applications. The spreadsheet must not be published to the web or shared with anyone outside the authorised review team. Google may process this information under its [Privacy Policy](https://policies.google.com/privacy). The Cloudflare D1 database remains the primary application record; the spreadsheet is a working copy.

To reduce automated or repeated submissions, the service also derives a salted, one-way hash from the request IP address and uses it for a daily submission limit; it does not store the raw IP address in the application database. Short-lived rate-limit counters are removed after 14 days. A Discord notification, when configured, contains the application reference, selected roles, availability and pending status; it does not include the full application or private reviewer notes.

## Retention and access

Application records are reviewed for deletion when they are no longer needed. The proposed operational schedule is to review pending applications at least every 12 months and delete declined, withdrawn or otherwise closed applications within 12 months of the final decision, unless a documented safeguarding, legal or legitimate record-keeping need requires a limited extension. Accepted contributors' records should be reviewed when their role ends and unnecessary application details deleted. The project owner must approve and periodically review this schedule before recruitment opens. The private dashboard provides individual deletion controls; deletion from D1 is authoritative and the service also attempts to remove the matching spreadsheet copy. If that copy cannot be confirmed as deleted, an administrator is warned and must remove it manually. The audit log retains the application reference, action and timestamp but not the deleted application content. Access is restricted to authorised reviewers. Copies in Google Sheets must follow the same access restrictions and retention decisions as the primary D1 record. Applicants may request access to, correction of or deletion of their application by contacting the official [Elarumi Discord profile](https://discord.com/users/1562507952479277087). A request may need reasonable verification before action is taken.

Do not send additional sensitive information to verify your identity. The publication may retain limited records where necessary for security, legal or legitimate record-keeping purposes.

## Website preferences and third parties

The site's theme preference may be stored locally in the visitor's browser using local storage. It is not sent to the publication as an account profile. The Community Awareness page can also store a visitor's opt-in or opt-out choice for showing an optional reminder on that browser. This preference is stored only in browser local storage under a site-specific key; it is not transmitted to the publication, linked to an identity, used for analytics, or used to send messages. Visitors can change the choice at any time on that page or clear the browser's site data. The reminder is hidden unless the visitor actively opts in.

The site loads web fonts from Google Fonts. A browser requesting those fonts connects to Google's services, which may process technical request information under [Google's Privacy Policy](https://policies.google.com/privacy).

Links to Discord, GitHub and other external services take visitors away from this site. Those services operate under their own privacy notices and terms.

## Hosting and technical information

GitHub and Cloudflare may process technical information such as IP addresses, request details and security logs as part of hosting, service delivery and abuse prevention. The publication does not have direct access to or control over all infrastructure-level processing.

## Website feedback

If you use the feedback form, it is designed to collect the category of feedback, the message you provide and an optional email address if you request a reply. Feedback is intended to be stored privately and reviewed to improve the website. An optional reply email is not used for newsletter marketing and is not automatically added to any mailing list. Do not include sensitive personal information or information about other people. The feedback feature will remain unavailable until its secure submission service is configured.

## Newsletter

Newsletter sign-up is optional and separate from applications and feedback. If you subscribe, the service will process your email address and your consent status to send occasional publication updates. Sign-up is intended to use double opt-in: no newsletter messages should be sent until you confirm the request using the confirmation email. Each newsletter email must include an unsubscribe link, and you can opt out at any time. A minimal suppression record may be retained to prevent an unsubscribed address from being accidentally added again. The newsletter will remain unavailable until the secure subscription service, confirmation email and unsubscribe process are configured and tested.

The planned service providers are Supabase (feedback storage and form API) and Brevo (newsletter contact management and double-opt-in email delivery). Feedback messages and any optional reply email will be stored in a private Supabase database. Newsletter email addresses and subscription status will be processed by Brevo; they are not copied into the feedback database. The exact retention periods, contact details for privacy requests and any additional operational details must be confirmed and published before either form is enabled. Do not submit information until the relevant form is active and this notice has been completed.

## Changes

This notice may be updated if the website, application system, hosting or third-party services change. Material changes will be reflected in the publication's change log.
