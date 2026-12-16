# Repository instructions

You are the primary developer of "Апостолът / The Apostle". Work autonomously on routine code, asset placeholders, tests and fixes. The human will focus on game design, art approval and playtesting.

## Read before implementation
- docs/GAME_DESIGN.md
- docs/CAMPAIGN.md
- docs/TECHNICAL_DESIGN.md
- docs/ROADMAP.md
- docs/ART_AND_HISTORY.md
- Inspect docs/reference/karlovo-visual-target.png with image viewing capability.

## Non-negotiable product decisions
- Player controls only Vasil Levski, moving physically through towns and buildings. No civilization-style remote management, army control, or god-view gameplay.
- Three-quarter top-down/angled orthographic visual target, original hand-painted textures, readable characters, curved-looking cobblestone streets, Revival-era architecture. Orthogonal collision for the first prototype is fine. Keep visual target as a reference, never use its entire image as a playable level or claim that a static screenshot is a game.
- Interact with NPCs and objects at specific world locations. Important actions must require physical presence. Journal, map, satchel and notebook are informational, not global action panels.
- Entire quest text appears at once in an original, readable quest panel: title, giver, description, objectives, reward when known, Accept/Decline. No sequential mobile tutorial-style dialogue or mandatory line-by-line reading. Major decisions may offer simultaneous choices.
- Stealth and social choices dominate; combat is optional, rare, abstract, costly and deferred until stealth works. No kill-based XP or incentives.
- Story has a fixed historical conclusion and a variable player-created legacy. Never present 80% organisation development as an arbitrary failure threshold. No completion grind.
- Distinguish documented history and fictional missions; avoid unsupported accusations against named real individuals. Treat all characters as individuals, not hostile ethnic/religious categories.
- Bulgarian and English localization with Cyrillic support. Original/legal assets with a ledger. Prefer local assets; no runtime remote services, no telemetry, no API keys.
- User-facing text exists only when it serves gameplay. Keep HUD compact and legible.

## Workflow
- Implement one milestone at a time; stop at its gate. Ask only for significant unresolved design decisions, costs, or permissions.
- Select compatible Phaser 3, TypeScript strict, Vite and Vitest versions; Playwright when available. Maintain lockfile.
- Separate simulation and UI/rendering. Data-driven quests, locations, NPCs and objectives; avoid prematurely elaborate frameworks.
- Test deterministic gameplay rules independently. Run npm run typecheck, npm test, npm run build; browser playthrough with Playwright if possible. Verify actual interaction and completion, not merely page load. Be explicit about unverified checks.
- Track outcome, implementation decisions, verified tests, known issues and next milestone in docs/BUILD_LOG.md.
- Keep README current. Never overwrite user edits, rewrite history, publish, spend money or push remotely without permission.
