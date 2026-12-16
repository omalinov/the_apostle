# Build log

## 2026-12-16 — M0 verified, M1 awaiting player review

Verified the existing Phaser 3 foundation, strict TypeScript configuration, lockfile, localized title and Vite dev server on Node 22.22.1. The Karlovo quest was already implemented.

The first browser run reproduced a pause menu opening when Escape dismissed the journal. Handle Escape synchronously before native dialog cancellation and ignore it in Phaser’s queued keyboard handler. Added a browser assertion for dismissal and a unit test for proximity after declining.

- Typecheck, Vitest (7 tests), production build and Chromium Playwright (1 test) passed. Vite warns about the 1.22 MB minified JS chunk.
- The browser run started in Bulgarian, declined, switched to English, accepted, closed the journal, tested wall collision, obtained confirmation, collected once, contributed 30 grosh, exited and restarted without console errors. Both allocation amounts and remote action restrictions have unit coverage.
- Reviewed both translation tables and the local captures in docs/screenshots/ (quest-bg.png, karlovo.png, result.png). Separate full runs in each language were not performed.

Next gate is player review of M1 movement, placeholder art and quest readability. M2 stealth waits for approval.

Checkpoint verification repeated all four checks successfully, including mission completion and restart in Chromium. Player review remains open.

## 2026-12-16 — M1.5 market square preview

Replaced geometric placeholders with independent local scenery and character frames. The existing district shares the preview kit. World positions, collision and quest rules are unchanged. Cached the paving tile before bending its courses to reduce startup cost. Added projected scenery shadows, closer framing, a portrait and a parchment tracker. Both locales now direct players south to Rada because green doors repeat.

Typecheck, seven Vitest tests, Vite build and Chromium completion through restart passed. The build retains the large JS chunk warning. Review docs/screenshots/karlovo.png (English) and quest-bg.png (Bulgarian), both 1280 × 720.

The square is still open, house and stall designs repeat and standing figures still use simple movement bobbing. M1 player review and M1.5 art approval remain open before expansion or M2.

Checkpoint verification passed typecheck, seven unit tests, production build and the Chromium mission through restart. Review captures remain local.

## 2026-12-16 — M2 stealth

Owner approved M1 gameplay and the M1.5 market preview. Added two fictional patrols, two H markers and a short market wall. Sight tests and the sampled cone display use the same solid footprints. Each guard watches a fixed direction, pauses when alerted and resumes the crossing as suspicion falls. Investigation is a stationary warning. Exposure adds 35 points per second and recovery removes 20. Retry restores the last quest decision in memory and resets both patrols. Restart clears the mission.

An east-road hide keypress was missed during browser verification. Moved H to native keydown with repeat suppression. Final typecheck, 11 Vitest tests, Vite build and both Chromium tests passed. Unit checks cover occlusion, thresholds, recovery, proximity and unobstructed bypasses throughout patrol. The browser route hid at both markers, recovered, triggered capture, retried behind the market patrol, collected and allocated funds, exited and restarted. A Bulgarian capture test verified full restart. See docs/screenshots/watch.png for the warning and market wall.

Limits include shared recolored guard art, session-only checkpoints and the existing Vite chunk warning. M3 social consequences and resources is next.

### M2 patrol and cover revision

Moved the H markers to the sheltered side of the stall and east courtyard wall. Ordinary cover breaks sight. H doubles recovery to 40 points per second. Replaced the short sideways movement with 165 and 210 pixel walks at different speeds, distance-driven watchman frames and a pause and sight sweep at each end. The side-view sprite mirrors during the turn and has no dedicated turning pose.

Verified clear routes and both shelter centers against both guards over complete patrol cycles. Typecheck, 11 Vitest tests, build and both browser runs passed after adjusting endpoints. Chromium checked capture, retry, both shelters, completion and restart. Local captures include watch.png and cover.png. M3 remains next.

### M2 five-second pursuit

Each guard walks toward the latest visible position at 95 world pixels per second. Every unobstructed sighting refreshes an independent five-second game timer. Time pauses in panels. An unseen player can escape while the guard checks the last sighting. On expiry the guard retraces the walk to the interrupted patrol. Capture requires proximity within 18 pixels during pursuit. The bilingual HUD shows pursuit and remaining search time.

Typecheck, 13 Vitest tests, build and both Chromium runs passed. Verified refresh with 50 ms remaining, contact capture, obstruction and return to patrol in simulation. The browser escaped around a market stall, triggered a second pursuit, retried after capture and completed the quest. Direct walking can stop at an obstruction until the search expires. The existing bundle size warning remains.

### M2 persistent pursuit and district patrols

Replaced the five-second rule at the owner's request. The cone starts a chase. Guards keep tracking Levski through lost sight and use a collision grid with straight segment checks to route around scenery. Pressing H within 21 pixels of either shelter ends every active chase. Guards resume their circuits and can spot Levski again after he emerges. The bilingual warning points toward the nearest shelter by straight-line distance.

The western route has seven waypoints and the eastern route has twelve. Both span more than 500 world pixels on each axis. Side-profile walking frames still face left or right during vertical movement. Vite still reports the bundle size warning.

Typecheck, 13 Vitest tests, build and three Chromium tests passed. Checked sustained pursuit, routing around stalls, both circuits and distant destinations. The browser escaped a chase by hiding, tested capture and retry, waited for the east patrol to pass and completed the mission. Bulgarian restart also passed. M3 remains next.

### Levski walk integration

Integrated the owner's reference-based preview sheet into the playable scene. Eight poses advance every ten world pixels after collision resolution. The standing pose returns at rest, against walls and in panels. Vertical motion keeps the last horizontal facing. No dedicated front or rear poses yet.

Typecheck, 15 Vitest tests, Vite build and four Chromium tests passed, including quest completion, pursuit and restart. Reviewed docs/screenshots/levski-steps.png from the Bulgarian 1280 × 720 browser run. The two rows show normal leftward and careful rightward movement. The browser test also checked that walking frames stopped against scenery. The existing bundle warning remains. M3 is next.

### Hiding objects

Replaced the green markers with a market kilim rack and a hay cart at the eastern wall. Their solid footprints block movement and sight. The bilingual H prompt appears within 36 pixels of a prop edge. H conceals the character and selection ring until exit. Moved the western patrol start clear of the cart and shifted a nearby tree for visibility.

Typecheck, 16 unit tests, production build and four Chromium tests passed. Verified both interactions, pursuit escape, restart and mission completion. English 1440 × 900 captures are docs/screenshots/cover.png and hay-cart.png. Hiding is immediate with no separate entry animation. The Vite bundle warning remains.

### M2 checkpoint verification — blocked

Typecheck, all 16 unit tests and the production build passed with the existing Vite chunk warning. Three of four Chromium tests passed, including mission completion after retry, Bulgarian restart and ending pursuit at the rug rack. In tests/walk.spec.ts:79 the walking draw count rose from 133 to 134 during the 300 ms wall-stop check. The test starts waiting within a position range, so it remains unclear whether the last draw preceded actual contact. Verify stationary position and frame timing before retrying the checkpoint. No commit created. M3 remains next after verification.

### M2 review fixes

Resolved the wall-stop failure. Player movement now clips each axis to the first solid boundary, sharing footprint and contact dimensions with guard navigation. The browser checks ten frames at contact with W held. Departure checks both guards in the simulation and the localized exit panel. Adjusted the western patrol’s final turn to keep a protected approach to the cart. Immediate pursuit still applies on sight.

Typecheck, 18 unit tests, production build and four Chromium tests passed. The wall test passed on both runs. The expanded mission run confirmed the exit warning and absence of the departure button while pursued, then capture, checkpoint recovery, completion and restart. Both patrol circuits passed the shelter approach checks. The Vite bundle warning remains. M3 is next. No commit created during fixes.

### M2 local checkpoint

Reverified typecheck, 18 unit tests, production build and four Chromium tests after the review fixes. The mission completed through capture, retry, hiding, blocked departure during pursuit, successful exit and restart. The wall-stop regression passed. Checkpoints remain session-only and Vite still warns about bundle size. Next milestone is M3 social consequences and resources.
