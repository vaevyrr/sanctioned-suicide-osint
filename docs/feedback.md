---
layout: page
title: "Website Feedback"
description: "Share feedback about the Elarumi Investigates website, accessibility and publication experience."
permalink: /feedback/
---

## Help improve this publication

Use this form to share suggestions, report a website problem or tell us about an accessibility barrier. Feedback is reviewed by the publication team; it is not an emergency or confidential reporting service.

For a proposed factual correction or right-of-reply request, please use the process on the [Contact and right of reply page]({{ '/contact/' | relative_url }}). For a security vulnerability, follow the private process on the [Website security page]({{ '/security/' | relative_url }}).

<div class="application-notice">
  **Please keep your submission safe:** Do not include passwords, private messages, identity documents, home addresses, telephone numbers, financial details, information identifying private individuals, or sensitive personal information. Do not submit details about suicide or self-harm methods, graphic material, threats or allegations that cannot be substantiated.
</div>

<form class="public-form" data-feedback-form data-api-base="https://YOUR_PROJECT_REF.supabase.co" data-api-key="YOUR_SUPABASE_PUBLISHABLE_KEY">
  <div class="form-field">
    <label for="feedback-category">What is your feedback about? <span aria-hidden="true">*</span></label>
    <select id="feedback-category" name="category" required>
      <option value="">Choose a category</option>
      <option value="Website issue">Website issue or broken link</option>
      <option value="Accessibility">Accessibility</option>
      <option value="Suggestion">Suggestion or improvement</option>
      <option value="Reader experience">Reader experience or clarity</option>
      <option value="Other">Other</option>
    </select>
  </div>
  <div class="form-field">
    <label for="feedback-message">Your feedback <span aria-hidden="true">*</span></label>
    <textarea id="feedback-message" name="message" rows="6" maxlength="3000" required placeholder="Tell us what happened, which page is affected, or what could be improved."></textarea>
    <small>Maximum 3,000 characters. Please do not include sensitive or identifying information.</small>
  </div>
  <div class="form-field">
    <label for="feedback-email">Email address (optional)</label>
    <input id="feedback-email" name="email" type="email" maxlength="254" autocomplete="email" placeholder="Only if you would like us to reply">
    <small>Providing an email address is optional. Do not include one if you do not want a reply.</small>
  </div>
  <div class="form-field form-trap" aria-hidden="true">
    <label for="feedback-website">Leave this field empty</label>
    <input id="feedback-website" name="website" type="text" tabindex="-1" autocomplete="off">
  </div>
  <label class="choice agreement"><input type="checkbox" name="privacy_acknowledged" required> I have read the <a href="{{ '/privacy/' | relative_url }}">privacy notice</a> and confirm that this feedback does not contain information that should not be submitted. <span aria-hidden="true">*</span></label>
  <button type="submit">Send feedback</button>
  <p class="form-result" data-feedback-result role="status" aria-live="polite" tabindex="-1">The feedback form will open once the secure submission service has been configured.</p>
</form>

<script src="{{ '/assets/public-forms.js' | relative_url }}" defer></script>

## What happens to feedback?

Feedback may be used to identify broken pages, improve accessibility, clarify explanations and prioritise website improvements. Submissions are not automatically published. If you provide an email address, it will be used only to respond to your feedback and will not be added to the newsletter.

We cannot guarantee an individual response or a particular response time. Read the [privacy notice]({{ '/privacy/' | relative_url }}) for more information.
