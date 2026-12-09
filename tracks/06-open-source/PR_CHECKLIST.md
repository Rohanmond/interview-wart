# Before you open a PR

## Claiming

- [ ] The issue is open, unassigned, and nobody in the thread has said "I'm working on this" in the last 2 weeks.
- [ ] You commented with a short plan, for example: *"I'd like to take this. Plan: add `X` in `path/file.ts`, cover it with a test in `…`. Does that match what you want?"*
- [ ] A maintainer acknowledged it, or the CONTRIBUTING guide says no assignment is needed.
- [ ] You hold at most 2 claimed issues at a time.

## Code

- [ ] Followed `CONTRIBUTING.md`: branch name, commit style (often Conventional Commits, e.g. `fix(api): …`), lint and format commands.
- [ ] The change is small and focused: one issue, one PR. No drive-by refactors.
- [ ] Tests added or updated, and the repo's test command passes locally.
- [ ] Types pass (`tsc` / `pnpm typecheck`), and lint passes.
- [ ] Signed the CLA or DCO if the repo needs one (`git commit -s` for DCO).

## PR description

- [ ] `Closes #<issue>` on the first line.
- [ ] **What and why**, in 2–3 sentences.
- [ ] **How to test**: exact steps or a command.
- [ ] Screenshots or a short GIF for anything visible.
- [ ] Any trade-off or open question stated honestly.

## After opening

- [ ] Reply to review comments within 24 hours, push fixes as new commits (do not force-push unless asked), and thank the reviewer.
- [ ] Update `CONTRIBUTIONS.md` when the status changes.
