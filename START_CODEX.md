# First task

Start Codex from the repository root and send:

> Read AGENTS.md and all Markdown documents under docs/. Inspect docs/reference/karlovo-visual-target.png. Follow the agreed design, and implement milestones M0 and M1 only. Create the playable browser game using Phaser 3, TypeScript, Vite and Vitest, with an original small angled top-down Karlovo district and physically located NPC quest interactions. I want to control Levski and finish one complete quest, with a full-text Accept/Decline quest panel, correct collisions, a readable HUD, a journal, and a result/restart screen. Use coherent original placeholder art and build a path towards the approved visual reference; don't try to fake the game using the screenshot as a background. Own the implementation and testing. Run all checks and, if possible, play through the result in a browser using Playwright and capture a screenshot. Fix issues; update the README and build log. Stop after the M1 gate and tell me how to run it and what remains.

# Subsequent tasks

Next milestone:
> Read AGENTS.md, the design documents, and docs/BUILD_LOG.md. Implement the next unfinished milestone in docs/ROADMAP.md. Stay within scope, run the checks, playtest it where possible, and fix any issues. Stop at the milestone gate.

Visual improvement:
> Compare the actual gameplay screenshot to docs/reference/karlovo-visual-target.png. Make a short prioritized list of discrepancies, then implement the biggest improvements within the current milestone. Maintain collision/readability, original assets, and the same gameplay. Verify the screenshot and input again.

Feedback/bugs:
> Reproduce this issue: [describe the action and what happens]. Fix the smallest underlying cause, add an appropriate test, and verify in the browser. Do not change unrelated game systems.

Review:
> Review the current milestone against the acceptance criteria. Report and fix blocking bugs, regressions, missing accessibility/localization, and deviations from the design. Run the tests and verify the mission from beginning to end.

When a session ends, documentation and Git record the work. Start the next session in the same repository rather than creating a new project or copying the conversation.
