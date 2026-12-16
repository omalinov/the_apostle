---
name: review
description: Review The Apostle code or a milestone diff for actionable bugs, architectural risks and gate gaps. Read-only.
---

Follow AGENTS.md. Work solo unless the user explicitly requests delegation. Reuse current context and inspect only relevant files.

Start with the requested scope or git status --short, staged and unstaged diffs and relevant untracked sources. Consult docs/TECHNICAL_DESIGN.md and the matching docs/ROADMAP.md gate. Follow only affected callers, rules, data and tests.

Look for Phaser or DOM dependencies in deterministic simulation, inconsistent collision and occlusion, frame-dependent movement, bypassed proximity checks, repeated effects, stale restart state and leaked input. Check relevant BG/EN keys, accessible complete quest panels, local assets and regression coverage. Evaluate only systems due at this gate.

Verify suspected failures with focused checks where practical. Lead with findings ordered by severity, giving file and line, trigger, impact and smallest corrective action. Separate confirmed defects from unverified risks. If none, say so and identify coverage gaps. Leave source, docs and Git state unchanged.
