---
name: playtest
description: Play through The Apostle in a browser, reproduce gameplay bugs and fix confirmed defects within the current milestone.
---

Follow AGENTS.md. Work solo unless the user explicitly requests delegation. Reuse current context and inspect only relevant files.

Use the active docs/ROADMAP.md gate and tests/game.spec.ts. Start with npm run test:e2e when available. Supplement uncovered steps using real keyboard and mouse input on the local game. Start fresh, record locale, viewport, console errors and failure screenshots. Avoid state injection for completion evidence.

For playable Karlovo, walk Levski to the merchant, decline and reopen, accept the full quest, visit the representative, return for one donation, allocate at the host, exit and restart. Try early or distant interactions, duplicate claims and blocked paths. Check both languages, journal, modal pause/focus, resize and relevant retry routes.

Before editing, complete AGENTS.md reading and reference inspection once. Isolate the smallest underlying defect. Add a Vitest rules regression or Playwright interaction test, fix it and replay the failing path plus a successful run. Run npm run typecheck, npm test, npm run build and available browser tests after fixes. Log changes and verification in docs/BUILD_LOG.md and keep README.md accurate. Report steps, expected and actual outcomes, fixes and unverified paths. No feature expansion or commit.
