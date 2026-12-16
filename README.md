# Апостолът / The Apostle

A single-player, character-driven historical stealth adventure with RPG quests and strategic consequences. Browser-first, desktop keyboard and mouse. Set in the Bulgarian lands during the National Revival, inspired by Vasil Levski's work circa 1869–1872, concluding with his historical death and the legacy of the organisation.

This is the agreed game design and Codex handoff, not a runnable game yet. It supersedes the earlier starter brief.

## Start on Ubuntu
1. Download and extract apostle-codex-project.zip. Put the apostle directory wherever you keep projects.
2. Open a terminal in apostle. Check git --version, node --version, npm --version, codex --version. Install missing tools from their official sources. Use a currently supported Node.js LTS and document the version.
3. Run git init; git add .; git commit -m "Initial game design and visual direction". Git may ask for your name and email if this is your first repository.
4. Run codex in this directory, sign in with ChatGPT if prompted, and paste the short task in START_CODEX.md.
5. Codex will generate the code and dependency lockfile in M0–M1. Do not expect npm commands to work before this.
6. Once M1 is implemented, run npm run dev in another terminal and open the URL printed by Vite (typically http://localhost:5173).
7. Play it yourself. Ask Codex to fix anything awkward before starting the next milestone; commit the verified state.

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
