
# UKBVVN Project - Master Development Instructions

## 1. Source of Truth

Before starting any development task, read:

docs/source-of-truth/UKBVVN_Master_Discovery_and_Prototype_Development_Plan_v5_Technical_Architecture.docx

This document is the primary internal development baseline.

Do not skip reviewing the document before implementing modules.

If DOCX parsing is unavailable, extract its contents using an available DOCX reader and review the complete document.

## 2. Requirement Governance

- Follow the tender and department-approved requirements.
- Treat Version 5.0 as the internal working baseline.
- Do not invent eligibility criteria, loan limits, subsidy calculations or approval rules.
- Keep unconfirmed business rules configurable.
- Record assumptions and pending clarifications.
- Maintain requirement traceability.

## 3. Mandatory Bilingual Requirement

The entire system must support:

- Hindi (hi)
- English (en)

This includes applicant portal, officer dashboard, forms, validation,
notifications, reports, PDFs and user-facing messages.

Requirements:
- Implement centralized translation dictionaries.
- Do not hardcode user-facing strings in components.
- Maintain consistent Hindi and English terminology.
- Support language switching without losing form data.
- Persist user language preference.
- Use Unicode-compatible database storage.
- Ensure Hindi font rendering in generated PDFs.
- Keep business logic language-independent.

## 4. Development Standards

- Follow the approved project architecture.
- Use modular and reusable components.
- Implement server-side validation.
- Apply role-based access control.
- Maintain audit logs for important actions.
- Write unit, integration and end-to-end tests.
- Do not expose secrets or credentials.
- Do not use mock integrations as real production integrations.

## 5. Before Implementing Any Module

1. Read the relevant requirements.
2. Identify related forms, roles and workflows.
3. Identify dependencies.
4. Document assumptions.
5. Implement the module.
6. Test Hindi and English.
7. Update technical documentation.
8. Report completed and pending work.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
