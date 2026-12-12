# Repository Review — DataWeave Lab

Review date: 2026-12-12

## Executive summary

The repository is already a substantial static learning product, not just a collection of Markdown questions. It includes a 10,000-record JSON bank, curated Easy/Medium/Advanced material, a 60-topic interview set, browser-based practice pages, local progress/bookmarks, a service worker, deployment configuration, contribution guidance, and GitHub Actions quality checks.

The current default branch is `main`. The repository is public and the connected GitHub account has push permission.

## What is working well

- Clear learning progression from fundamentals to advanced transformations.
- Structured question records with IDs, difficulty, topic, input, DataWeave source, output, and explanations.
- A separate curated interview bank rather than forcing all content into one large dataset.
- Static hosting architecture: the main learning experience does not require a paid backend.
- Existing quality automation checks record count, IDs, required fields, difficulty ordering, question uniqueness, and curated Q&A duplication.
- PWA assets and offline caching are present.
- Contribution, support, security, release, and public-launch documentation already exist.

## Findings and risks

### 1. Browser-only account is a demo identity, not production authentication

The account registry, session, and password fingerprint are stored in local storage. The password fingerprint is a lightweight non-cryptographic hash and can be inspected or modified by the browser owner. There is no server-side identity, password reset, email verification, rate limiting, or cross-device account sync.

**Action:** Keep the limitation prominent. Do not collect real credentials or sensitive personal information through this login.

### 2. Learning progress is browser-local

Bookmarks, completed questions, review history, and streaks are stored locally. They do not follow a user to another browser/device and are not a secure per-user cloud profile.

**Action:** Describe progress as browser-local in product copy. A future synced profile requires a real backend and authenticated user identity.

### 3. DataWeave examples are not all runtime-certified

The 10,000-record audit validates structure and metadata. It does not execute every transformation against a Mule/DataWeave runtime.

**Action:** Continue to distinguish structurally validated records from runtime-tested examples. Add runtime verification only where a supported Mule/DataWeave test environment is available.

### 4. Large dataset download

The main question bank is approximately 10 MB. Loading the entire file can be slow on mobile networks and lower-memory devices.

**Action:** Consider splitting the bank into topic/difficulty chunks and loading only the selected section. Preserve the current JSON endpoint until a replacement has been tested.

### 5. Static audit is not browser end-to-end testing

The current audits validate repository structure and dataset quality, but they do not prove that every interactive workflow works in Chrome, Firefox, Safari, and mobile browsers.

**Action:** Add browser smoke tests for login, question search/filtering, challenge flow, bookmarks, progress, review, offline behavior, and account deletion.

## Change made in this review

- Account deletion now also clears the current `dataweave-lab-learning-v2` progress store, in addition to the legacy v1 store, so the deleted browser account does not leave the current progress data behind.

## Recommended next implementation order

1. Add browser end-to-end tests without changing the existing UI.
2. Optimize question-bank delivery with lazy-loaded chunks and keep a fallback path.
3. Add a verified DataWeave runtime test suite for a curated subset first.
4. If cross-device profiles are required, design a separate backend authentication/data layer; do not present local storage as secure authentication.
5. Add accessible keyboard navigation and automated accessibility checks to the existing pages.

## Review boundary

This was a source/configuration review of the repository's default branch. It was not a live production penetration test, a full browser compatibility test, or execution of all 10,000 DataWeave transformations.
