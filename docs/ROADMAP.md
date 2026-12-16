# Milestones (one task/gate at a time)

## M0 — Repository foundation
Scaffold Phaser 3 + TS + Vite + Vitest, lockfile, strict checks, localization, title/boot and README. Gate: npm run typecheck, npm test and npm run build pass, working dev server; document Node requirements.

## M1 — Walkable Karlovo quest
Original coherent placeholder district, angled top-down rendering, character controls, camera, collisions, 3 fictional NPCs (merchant, representative, host), full-text quest Accept/Decline with objective/reward, journal and restrained HUD; physically collect donation, visit committee and allocate funds, exit/results and restart. English/Bulgarian. Use screenshot as visual style guide; generate small reusable original textures rather than build an elaborate art pipeline now.
Gate: complete entire mission from fresh state; can't walk through walls, accept remotely, duplicate reward, transfer remotely, skip objective, or get stuck by declining. Restart works, both locales reviewed, tests and build pass. Browser screenshots and user review.

## M1.5 — Market square visual review
Review the playable square against the owner reference before expanding the art kit or starting stealth. Check perspective, material detail, character readability and navigation.

## M2 — Stealth
Add two fictional guards, authored perception/occlusion, alerts/suspicion/decay, two explicit hiding spots, detection/checkpoint/restart, optional debug. Gate: distinguish seen vs obstructed; meaningful warnings, alternative route, hide, recover or retry, finish mission with no stealth softlock.

## M3 — Social consequences and resources
Trust, one optional quest/choice, one outfit and access zone, committee readiness/cohesion, meaningful allocation; visible consequences and status. Gate: multiple valid mission outcomes; core quest always has a fair completion path. No sequential dialogue. User reviews gameplay before expanding.

## M4 — Vertical slice art and polish
Develop approved visual kit: coherent modular houses/walls/cobbles, original character sprites/animation, doors/interiors, lighting/sound, clear HUD. Evaluate camera and asset production constraints against reference. Title/pause/audio, accessibility, saves. 10–15 minute target experience or documented revision. Playtest clean/direct, optional and retry routes. No blocking bugs. User approves art direction before batch production.

## M5 — Travel and persistent organisation
Second town and connected map, provisions/time travel, committee requests/updates, dated notebook information, save/load, outcomes influencing a subsequent quest. Still all decisions tied to world locations. Gate: complete two missions with meaningful persistent outcomes; no negative costs, softlocks or remote management.

## M6 — Growing pressure and optional defence
Add new fictional authored crisis/informant events and resource trade-offs, contextual defensive/escape mechanic only if playtest shows need. No combat farming. Additional quests and towns one at a time; maintain historical notes and asset ledger. Gate: mechanically/narratively distinct missions, fair escalation, no contradictory choices or unsupported historical claims.

## M7 — Final chapter and release
Fixed historical conclusion after final playable chapter, variable legacy and epilogue; story completion separate from organisation strength. Full BG/EN review, browser performance, accessibility, sound/asset licensing and release candidate. User approval before publishing. No public release until historical claims reviewed.
