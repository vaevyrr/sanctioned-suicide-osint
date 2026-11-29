---
layout: page
title: "Join Elarumi Investigates"
description: "Apply to volunteer with Elarumi Investigates."
permalink: /apply/
---

## Join the team

Interested in contributing to **Elarumi Investigates**? We welcome thoughtful people who value careful research, responsible communication and evidence-led conclusions.

These are **volunteer contributor opportunities, not paid jobs**. Applying does not guarantee acceptance, access to case material or a position on the team.

## Areas of interest

Choose every area that interests you:

- Open-source research
- Source verification
- Research writing
- Technical research
- Website development
- Editorial review
- Community support

Roles depend on project needs. Contributors may only undertake tasks they are qualified and authorised to perform.

## Contributor standards

All contributors must agree to use lawful, authorised and proportionate research methods; avoid hacking, access bypass, impersonation, doxxing, harassment or targeting private individuals; preserve source context; never fabricate or misrepresent evidence; respect confidentiality; disclose conflicts; and follow safeguarding instructions.

Access to sensitive or unpublished material is never automatic. It is limited to what is necessary for an authorised task. Contributors must not make public statements or contact organisations on behalf of Elarumi Investigates unless explicitly authorised.

## Application form

You must [create an applicant account or sign in]({{ '/account/' | relative_url }}) before submitting. Your application will be linked to your account so you can check its reference and review status later. Complete the form below using only information needed to assess your application.

<div class="application-notice">
  **Privacy and safety:** Do not submit passwords, identity documents, home addresses, private records, financial information or sensitive personal information. Do not include information about other people. Applications are visible only to authorised recruitment reviewers.
</div>

<form class="application-form" data-application-form data-endpoint="https://elarumi-investigates-applications.xenny8992.workers.dev/api/applications">
  <div class="form-field">
    <label for="app-discord">Discord username <span aria-hidden="true">*</span></label>
    <input id="app-discord" name="discord_username" type="text" maxlength="100" autocomplete="off" required placeholder="Your Discord username">
  </div>
  <div class="form-field">
    <label for="app-name">Preferred name or alias</label>
    <input id="app-name" name="preferred_name" type="text" maxlength="100" autocomplete="nickname" placeholder="Optional">
  </div>
  <fieldset class="form-field">
    <legend>Which roles interest you? <span aria-hidden="true">*</span></legend>
    <label class="choice"><input type="checkbox" name="roles" value="Open-source Research"> Open-source research</label>
    <label class="choice"><input type="checkbox" name="roles" value="Source Verification"> Source verification</label>
    <label class="choice"><input type="checkbox" name="roles" value="Research Writing"> Research writing</label>
    <label class="choice"><input type="checkbox" name="roles" value="Technical Research"> Technical research</label>
    <label class="choice"><input type="checkbox" name="roles" value="Website Development"> Website development</label>
    <label class="choice"><input type="checkbox" name="roles" value="Editorial Review"> Editorial review / fact-checking</label>
    <label class="choice"><input type="checkbox" name="roles" value="Community Support"> Community support</label>
  </fieldset>
  <div class="form-field">
    <label for="app-intro">Tell us about yourself and why you'd like to contribute <span aria-hidden="true">*</span></label>
    <textarea id="app-intro" name="introduction" rows="5" maxlength="2000" required placeholder="A short introduction…"></textarea>
  </div>
  <div class="form-field">
    <label for="app-skills">Relevant skills or experience</label>
    <textarea id="app-skills" name="skills" rows="4" maxlength="1500" placeholder="Optional. Please do not include confidential information."></textarea>
  </div>
  <div class="form-field">
    <label for="app-examples">Example of your work (URL only)</label>
    <input id="app-examples" name="examples_url" type="url" maxlength="500" placeholder="https://…">
  </div>
  <div class="form-field">
    <label for="app-availability">General availability <span aria-hidden="true">*</span></label>
    <select id="app-availability" name="availability" required>
      <option value="">Choose one</option>
      <option>Occasional</option>
      <option>A few hours per week</option>
      <option>Regular contributor</option>
      <option>Project-based only</option>
    </select>
  </div>
  <div class="form-field">
    <label for="app-collaboration">Preferred collaboration method</label>
    <input id="app-collaboration" name="collaboration" type="text" maxlength="500" placeholder="For example, Discord text chat">
  </div>
  <div class="form-field form-trap" aria-hidden="true">
    <label for="app-website">Leave this field empty</label>
    <input id="app-website" name="website" type="text" tabindex="-1" autocomplete="off">
  </div>
  <label class="choice agreement">
    <input type="checkbox" name="standards_agreed" required>
    I have read and agree to the contributor standards above. I understand that this is a voluntary opportunity and that applying does not guarantee acceptance. <span aria-hidden="true">*</span>
  </label>
  <button type="submit">Submit application</button>
  <p class="form-result" data-application-result role="status" aria-live="polite" tabindex="-1">The application form will open once the secure submission service has been configured.</p>
</form>

<script src="{{ '/assets/applications.js' | relative_url }}" defer></script>

## What happens next?

1. Your application is stored in the private recruitment database.
2. A minimal notification containing the application reference and selected roles is sent to the authorised recruitment Discord channel, if configured.
3. An authorised reviewer considers the application and may contact you through the Discord username you supplied.
4. If there is a potential fit, the proposed scope, expectations and access boundaries are explained before any work begins.

We cannot guarantee a response time. Applications may be declined or paused when no suitable role is available.

## Important information

Elarumi Investigates is an independently maintained project. These opportunities do not create an employment relationship, partnership, official representative status or entitlement to payment. Contributors must not describe themselves as official representatives unless that status has been expressly confirmed.

Read the [privacy notice]({{ '/privacy/' | relative_url }}) before applying. **Evidence before assumptions. Verification before conclusions.**
