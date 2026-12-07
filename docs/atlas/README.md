# Atlas OS — Elarumi Investigates

Atlas is a new, standalone research operating environment for Elarumi Investigates.

## Current release: 0.1.0

This release is a browser-based local prototype. It includes:
- A command-centre dashboard and workspace navigation.
- Case creation and search.
- An evidence ledger with observed, corroborated, unverified and interpretation classifications.
- Research notes and methodology guidance.
- A timeline, local activity stream and local audit preview.
- JSON workspace export and demo-data reset.
- Responsive desktop and mobile layouts.

## Run locally

Open `index.html` in a modern browser, or serve the repository root with any static file server and visit `/atlas/`.

## Important security boundary

This release has **no production authentication, server-side authorisation, encrypted storage, multi-user collaboration, tamper-resistant audit log, file upload or backend connection**. Data is stored in the current browser's local storage and can be changed or deleted by the browser user. The interface uses synthetic demo records only.

Do not enter confidential material, personal information, private source identities, credentials, direct access routes, or harmful content. The public GitHub Pages deployment is not a secure research vault.

## Planned architecture

The production design should separate:
1. Static application shell and public documentation.
2. Authenticated API with server-side role and case-level authorisation.
3. D1 relational data store with versioned migrations and backups.
4. Append-only audit events written by the API.
5. Explicit retention, export, correction and deletion controls.
6. Automated tests for authorisation boundaries, validation, migrations and recovery.

Production activation must be a separate, reviewed deployment. Never imply that a client-side gate or `noindex` directive is access control.

## Research safety principles

Atlas is designed for evidence-led public-interest work. Keep technical analysis aggregate and non-navigational. Do not build directories of routes to harmful material. Do not store personal data or private communications without a lawful, documented need. Distinguish observations from interpretations and state uncertainty clearly.
