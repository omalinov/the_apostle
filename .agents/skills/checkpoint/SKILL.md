---
name: checkpoint
description: Verify and document an explicitly requested local Git checkpoint for The Apostle and create one scoped commit.
---

Follow AGENTS.md. Work solo unless the user explicitly requests delegation. Reuse current context and inspect only relevant files.

Inspect git status --short, both staged and unstaged diffs, and relevant untracked files. Identify the requested changes and existing unrelated edits. Check the applicable docs/ROADMAP.md gate without starting new work.

Run npm run typecheck, npm test and npm run build. For gameplay changes run npm run test:e2e where available and verify a real route through completion. Record unavailable checks separately. Stop before committing on failed checks or missing required verification unless the user explicitly requests a work-in-progress commit.

Create or append docs/BUILD_LOG.md with outcome, decisions, checks, known issues and next milestone or remaining gate. Update README.md for changed setup or controls and docs/ASSETS.md for shipped asset sources, rights, modifications and paths. Keep pending human reviews open.

Commit only when the user requested a checkpoint or commit. Stage explicit scoped paths, exclude generated captures, build output and secrets, and inspect the intended diff including whitespace checks. Preserve unrelated staged work using git commit --only with reviewed whole-file paths when safe. Isolate mixed hunks or pause if scope is ambiguous. Skip empty commits. Verify git show --stat -1 and git status --short. Report hash, checks and remaining edits. Never amend, push or publish.
