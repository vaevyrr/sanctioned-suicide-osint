---
layout: page
title: "Account access"
description: "Register or sign in to the Elarumi Investigates applicant portal."
permalink: /account/
sitemap: false
---

## Your Elarumi Investigates account

Applicants can create an account to submit and track their own application. Team access requests require administrator approval before sign-in is enabled.

<div class="admin-warning" role="note">
  **Privacy:** Use a password you do not use elsewhere. Your account email is collected as a contact identifier but is not currently email-verified. Do not submit sensitive personal information.
</div>

<div class="account-portal" data-account-portal data-api-base="https://elarumi-investigates-applications.xenny8992.workers.dev" data-admin-url="{{ '/admin/' | relative_url }}">
  <div data-account-forms class="account-grid">
    <form class="public-form" data-account-login>
      <h2>Sign in</h2>
      <div class="form-field">
        <label for="account-login-email">Email address</label>
        <input id="account-login-email" name="email" type="email" maxlength="254" autocomplete="username" required>
      </div>
      <div class="form-field">
        <label for="account-login-password">Password</label>
        <input id="account-login-password" name="password" type="password" minlength="12" maxlength="128" autocomplete="current-password" required>
      </div>
      <button type="submit">Sign in</button>
    </form>
    <form class="public-form" data-account-register>
      <h2>Create an account</h2>
      <div class="form-field">
        <label for="account-name">Display name</label>
        <input id="account-name" name="display_name" maxlength="80" autocomplete="nickname" required>
      </div>
      <div class="form-field">
        <label for="account-register-email">Email address</label>
        <input id="account-register-email" name="email" type="email" maxlength="254" autocomplete="email" required>
      </div>
      <div class="form-field">
        <label for="account-register-password">Password (12 characters minimum)</label>
        <input id="account-register-password" name="password" type="password" minlength="12" maxlength="128" autocomplete="new-password" required>
      </div>
      <div class="form-field">
        <label for="account-confirm-password">Confirm password</label>
        <input id="account-confirm-password" name="confirm_password" type="password" minlength="12" maxlength="128" autocomplete="new-password" required>
      </div>
      <div class="form-field">
        <label for="account-type">Account type</label>
        <select id="account-type" name="account_type">
          <option value="applicant">Applicant</option>
          <option value="team">Investigation team access request</option>
        </select>
        <small>Team accounts remain pending until approved by an administrator.</small>
      </div>
      <button type="submit">Create account</button>
    </form>
  </div>
  <p class="form-result" data-account-message role="status" aria-live="polite" tabindex="-1">Sign in or create an account to continue.</p>
  <section data-account-panel hidden>
    <h2>Your account</h2>
    <p data-account-name></p>
    <button type="button" data-account-logout>Sign out</button>
    <h2>Your applications</h2>
    <div data-my-applications class="application-list"></div>
  </section>
</div>

<script src="{{ '/assets/account.js' | relative_url }}" defer></script>

## Account limitations

Email verification and self-service password recovery are not yet available because the project has not configured an outbound email service. If you lose access, contact the project administrator through the published contact channel. Never send your password to anyone. Sessions last seven days. The session token is held in session storage for the current browser tab and is cleared on sign-out or when the tab is closed. Do not use the portal on a shared device.
