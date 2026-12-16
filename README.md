# Апостолът / The Apostle

A single-player, character-driven historical stealth adventure with RPG quests and strategic consequences. Browser-first, desktop keyboard and mouse. Set in the Bulgarian lands during the National Revival, inspired by Vasil Levski's work circa 1869–1872, concluding with his historical death and the legacy of the organisation.

## Run locally
Use Node 22.12+ (tested with 22.22.0) and npm. Run `npm ci`, then `npm run dev` and open the local Vite URL. Check with `npm run typecheck`, `npm test` and `npm run build`.
No remote repository is required. A private Git remote is optional if you want backup or cloud Codex later. Do not add credentials to Git. No backend or API keys are needed for the game itself.

## Files
- AGENTS.md — persistent instruction file for Codex.
- START_CODEX.md — initial task and repeatable follow-up prompts.
- docs/GAME_DESIGN.md — agreed player experience, quests, resource systems, mission design and failures.
- docs/CAMPAIGN.md — rising pressure, fixed historical conclusion, variable legacy.
- docs/TECHNICAL_DESIGN.md — stack, architecture and tests.
- docs/ROADMAP.md — implementation stages and verification gates.
- docs/ART_AND_HISTORY.md — historical integrity and practical asset pipeline.
- docs/reference/karlovo-visual-target.png — approved concept screenshot; visual target, not a ready-made level.

## Core rule
Play as Levski, not as a god-view strategy manager. Actions happen in the world; menus are primarily informational. Complete the story, influence the legacy. No arbitrary progress grind or forced failure simply because readiness is below 100%.

## Karlovo prototype

Move with WASD or the arrow keys. Hold Shift to walk slowly. Approach a contact and press E to interact. J opens the journal. Escape closes a panel or pauses play. Switch languages on the title or pause screen.

For the browser check, install Chromium with `npx playwright install chromium` after setup and run `npm run test:e2e`. Playwright starts Vite on port 5182 and writes local review captures to `docs/screenshots/`.

The market square art preview uses local PNG sheets in `public/assets/`. See [art direction](docs/ART_AND_HISTORY.md) and [asset sources](docs/ASSETS.md). The reference stays outside the playable build.

## Stealth in Karlovo

Two guards patrol the western market and courtyards, the streets around the inn and the east gate. An amber cone shows where each guard can spot you. Once spotted, the guard keeps chasing you even after turning a corner or leaving the cone.

Follow the arrow to the rug rack south of the market or the hay cart by the eastern courtyard wall. Approach the object and press H to end all active chases. You must end any active chase before leaving Karlovo. Stay hidden while the guards walk away. Press H again or move to emerge. If a guard reaches you, retry from your last quest decision or restart the mission. Checkpoints last for the current page session. Opening a panel pauses patrols.

Levski’s eight-pose walk follows distance traveled. Shift slows the stride. North and south movement retain the last side facing. The browser test captures normal and careful walking in `docs/screenshots/levski-steps.png`.
