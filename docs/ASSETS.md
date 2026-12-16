# Asset ledger

| Source | Use | Origin and rights |
| --- | --- | --- |
| `docs/reference/karlovo-visual-target.png` | Art direction only | Owner-approved generated concept. Excluded from the game build. |
| `docs/reference/karlovo-owner-target.png` | Owner-supplied direction | Unmodified upload. Same RGB content as the project reference. Documentation only. |
| `public/assets/market.png` | House, tree, stall and wall | Generated for this project with OpenAI ImageGen using the owner reference. Original transparent sheet. Phaser crops, scales and mirrors frames. |
| `public/assets/people.png` | Levski, three fictional contacts and HUD portrait | Same generation source. Transparent sheet with runtime sprite and CSS portrait crops. |
| `public/assets/stones.png` | Cobblestones | Same generation source. Canvas desaturates and offsets courses at runtime. |
| `src/art.ts` | Shadows, player ring, exit and objective markers | Original project rendering code using Canvas and Phaser. |

Generated assets are subject to applicable OpenAI terms. No third-party asset packs or reference screenshot pixels are loaded as scenery.

M2 uses `public/assets/watchman.png`, an original transparent watchman sheet generated for this project with OpenAI ImageGen under the same terms. `src/watch.ts` aligns the four walking poses, mirrors them for the return leg and draws the cones, markers and shadows. The market barrier reuses the existing wall frame.

`public/assets/levski-walk.png` is the transparent eight-pose sheet generated with OpenAI ImageGen for the walking preview using the owner-supplied Karlovo reference. The same generation terms apply. Phaser crops the unmodified sheet at runtime, aligns the boot soles and mirrors the side view. The standing pose and portrait remain in `people.png`.

`public/assets/cover.png` is an original transparent sheet generated with OpenAI ImageGen using the owner-supplied Karlovo reference under the same terms. Phaser crops the hay cart and kilim rack independently and projects their shadows at runtime.
