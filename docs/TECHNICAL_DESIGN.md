# Technical design

## Stack
Desktop-first static browser game. Phaser 3 (do not mix Phaser 4 API), TypeScript strict, Vite, Vitest; Playwright for browser testing if supported. HTML/CSS overlay for accessible full-text quest panels and menus; Phaser handles scene, rendering, input and movement. Select compatible supported releases, record Node requirement, commit dependency lockfile. Local assets; no backend, accounts, API keys or API calls for gameplay.

## Suggested layout (keep small)
src/main.ts, game/config.ts, scenes/{Boot,Town,Result}Scene.ts, systems/{Movement,Interaction,Objectives,Quest,Perception,GuardStateMachine}.ts, state/{Mission,Campaign}State.ts, data/locations/karlovo.ts, data/quests/merchant.ts, data/locales/{bg,en}.ts, ui/, save/, tests/, public/assets/. Only create files needed for current milestone.

## Rules
- Simulation/data independent of scene and rendering where practical; deterministic tests for state transitions and rewards.
- Separate orthogonal collision/navigation grid from angled visual artwork. Feet anchors/y-sort. Collision map and occlusion share world geometry; art silhouette not necessarily collision bounds.
- Movement normalized diagonally and elapsed-time based; clamp long dt. Camera pan and zoom with readable player and lanes; establish coherent tile/world scale. Support 1280x720 and larger, scale with letterboxing or adaptable HUD.
- NPC quest panels activated solely by proximity and interaction; pause game while open, focus/keyboard support, prevent leaked movement and duplicate claims. All descriptions shown simultaneously, no chat-driven overlays.
- Data-driven location and quest objects with stable IDs: prerequisites, objectives, interactions, rewards, flags, locale keys. Example quest fields: id, titleKey, giverNpcId, descriptionKey, objectives[], rewardEffects[], nextQuestId?. Mission state tracks quest status, counters, funds, trust, and received reward IDs.
- Committee mutations require physical interaction with authorised world context (pure rules testable independently); menus read state. Regional travel action requires actual exit trigger.
- Save versioned local JSON at mission boundaries initially. Validate input, recover gracefully, separate language preferences and campaign. No autosave every frame.
- Use original procedural placeholders until approved graphic production. Store assets locally, maintain docs/ASSETS.md. Concept screenshot only a reference, not a background in the game. UI is inspired by the screenshot, not pixel-exact to another product.

## Scripts
npm run dev, npm run build, npm run typecheck, npm test (noninteractive). npm run test:e2e if established. Lockfile supports npm ci after setup. Run all checks at each milestone.

## Testing
Vitest: movement normalization, interaction range, quest accept/decline and stage prerequisites, exact once rewards, objective completion and restart, committee location requirement; later perception/occlusion, suspicion gain/decay, hiding, FSM, trust bounds, travel costs and save validation. Browser: title, localization, physical proximity, movement/collision, full-text accept/decline, complete return-and-reward, committee interaction, exit/restart, pause and resize, debug console. Test different choices and at least one successful run. Record screenshot and any blocked verification.
