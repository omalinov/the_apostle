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
