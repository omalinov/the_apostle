---
name: visual
description: Implement and verify visual improvements in The Apostle’s playable game, including character animation, scenery, lighting, camera and UI. Use for visual changes or explicit visual reviews.
---

Follow AGENTS.md. Work solo unless the user explicitly requests delegation. Preserve unrelated edits and gameplay behavior.

**Implement by default.** Apply the requested change directly to the playable game, including asset creation or editing, loading and runtime integration as needed. When invoked without a specific target, compare current gameplay to the approved reference and implement the highest-impact improvement within the current milestone. Keep owner approval open for art direction and batch production.

If the user explicitly requests only a review, plan or standalone preview, respect that scope and leave the playable game unchanged. For reviews, rank visible issues by player impact, location and suggested remedy.

## Inspect and implement

Read the current gate in docs/ROADMAP.md and the relevant art phase in docs/ART_AND_HISTORY.md. Follow the repository’s pre-implementation reading rules. Inspect live gameplay and compare it with docs/reference/karlovo-visual-target.png using an image viewer. Use the concept for direction only. Never use it as a level or UI source.

Focus on the requested feature. Check relevant details such as perspective, scale, walkable edges, foot placement, depth ordering, Revival materials, lighting, silhouettes, HUD contrast and Bulgarian Cyrillic legibility. Reuse suitable local assets. Store new runtime assets in the project and document their provenance in docs/ASSETS.md.

For animation, connect the frames to actual gameplay state. For walking, drive the stride from distance traveled, keep feet anchored and stop stepping when blocked, idle or paused. A sprite sheet or standalone preview alone does not complete an in-game change.

## Verify and report

Run npm run typecheck, npm test, npm run build and npm run test:e2e where available. Exercise the changed feature in the browser, including movement and interaction. Inspect fresh captures in docs/screenshots/ and record viewport and locale. For motion, inspect multiple frames or a recording across relevant transitions and speeds. Fix in-scope issues and verify again.

Update docs/BUILD_LOG.md and README.md as applicable. Report what changed in the game, capture paths, checks, remaining limitations and any required owner review. If blocked, identify the exact missing verification or implementation.
