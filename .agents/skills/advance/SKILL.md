---
name: advance
description: Implement only the next unfinished milestone in The Apostle when asked to advance the roadmap.
---

Follow AGENTS.md. Work solo unless the user explicitly requests delegation. Reuse current context and inspect only relevant files.

Follow the pre-implementation reading and image inspection in AGENTS.md once per current revision. Compare docs/ROADMAP.md in order with the latest docs/BUILD_LOG.md entries if present, relevant tests and current behavior. Verify missing evidence before assuming a gate passed or rebuilding existing work.

Name the earliest open milestone and its remaining gate criteria. If only human review remains, present evidence and stop. If all gates passed, report that. Otherwise implement only missing work for that milestone. Keep deterministic rules and stable content IDs independent of Phaser 3 rendering and HTML panels. Preserve physical interaction, BG/EN parity and the lockfile. Record shipped asset provenance in docs/ASSETS.md.

Add focused Vitest coverage. Run npm run typecheck, npm test and npm run build. Use npm run test:e2e where available and exercise the gate in a browser, including completion when playable. Fix in-scope failures. Update README.md as needed and create or append docs/BUILD_LOG.md with decisions, results, open issues and next gate. Report evidence, unverified criteria and any required human review. Stop there without committing.
