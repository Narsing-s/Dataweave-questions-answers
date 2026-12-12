# DataWeave Lab Academy 2.0 — Safe implementation plan

## Product goal

Extend the existing static-first DataWeave Lab into a practical developer academy without replacing its current Explorer, Practice Bank, Assistant, progress/review pages, authentication demo, question datasets, curated Q&A, or deployment model.

## Non-negotiable compatibility rules

- Keep `main` stable; all work is developed on `feat/dataweave-lab-academy-v2` and proposed through a pull request.
- Do not rename, regenerate, reorder, or delete existing question IDs or curated content.
- Preserve the current browser-local account and learning storage contracts.
- New storage uses versioned, namespaced keys and must not overwrite existing keys.
- No paid APIs, hosted services, build dependencies, analytics, or external runtime downloads are introduced by the free core.
- Clearly label local draft tools separately from actual DataWeave runtime execution.
- Never evaluate user-entered DataWeave with JavaScript, `eval`, or a home-grown pseudo-runtime.

## Repository baseline

The application is a static HTML/CSS/JavaScript PWA. Existing functionality includes the 10,000-record practice bank, curated Easy/Medium/Advanced material, interview Q&A, local account demo, local bookmarks/progress/review, assistant search, and repository quality audits.

Known constraints from the repository review:
- Browser-only login is a demo identity, not production authentication.
- Progress is local to one browser/device.
- The 10,000-record bank is structurally validated; it is not all runtime-certified.
- Loading the complete JSON bank can be expensive on mobile.
- Static audits do not replace browser end-to-end tests.

## Incremental delivery

### Phase 1 — Free Academy foundation (this branch)
- Add a separate Academy Studio page, leaving the existing Explorer UI and question bank untouched.
- Add a local DataWeave draft editor with copy/download and explicitly non-executing semantics.
- Add JSON payload syntax validation and formatted preview (JSON only).
- Add a simple visual field mapper that generates editable DataWeave draft code for safe dot-path mappings.
- Add local snippets and a versioned Academy module checklist.
- Read existing progress through the existing `DataWeaveLearning.stats()` API; do not mutate its schema.
- Add an entry point from the authenticated Explorer navigation.

### Phase 2 — Verified runtime execution
- First select and document a supported MuleSoft/DataWeave runtime and licensing/distribution constraints.
- Keep runtime execution separate from the static frontend; isolate execution, apply resource limits, and never run untrusted transformations in the browser page's origin.
- If a fully free, supportable runtime cannot be provided, keep the Studio as a draft workspace and document a local developer setup rather than claiming execution.

### Phase 3 — Learning intelligence
- Add adaptive recommendations using topic/difficulty/attempt metadata already available locally.
- Add spaced repetition and mastery scoring with transparent formulas.
- Add export/import of progress with schema versioning and user-controlled files.
- Keep all learning usable without an AI provider.

### Phase 4 — AI tutor (optional adapter)
- Define a provider-neutral interface and a local no-AI fallback.
- Require user-supplied credentials or an explicitly approved free provider; never embed API keys in static JavaScript.
- Clearly label AI-generated output and do not send learner code/payloads without consent.

### Phase 5 — Production scenarios and interviews
- Add independently versioned project labs, test fixtures, expected outputs, debugging cases, and interview assessments.
- Mark each example as authored, structurally checked, or runtime verified; do not conflate these states.

### Phase 6 — Community, certificates and performance
- Add shareable challenge links, community contribution workflow, accessible certificates, and leaderboard only if privacy and anti-abuse requirements are solved.
- Split the 10,000-record bank into topic/difficulty chunks only after compatibility tests prove old URLs and IDs continue to work.

## Phase 1 validation checklist

- [ ] Existing required files and 10,000 records remain present.
- [ ] Existing quality audit passes.
- [ ] Existing site audit passes.
- [ ] Academy page is linked from authenticated Explorer.
- [ ] Unauthenticated direct Academy access redirects to the existing login.
- [ ] JSON validator accepts valid JSON and rejects malformed JSON.
- [ ] Mapper validates duplicate/invalid target names and generates a clearly labelled draft.
- [ ] Snippets and module completion persist only in namespaced local storage keys.
- [ ] No external service, paid dependency, or DataWeave execution claim is introduced.
- [ ] Mobile layout and keyboard labels are checked.

## Explicit limitations in Phase 1

The editor does not compile or execute DataWeave. JSON validation only parses JSON input. The visual mapper supports simple dot-separated payload paths and generates a starting template, not a universal schema mapper. Snippets and module progress remain in the current browser and do not sync across devices.
