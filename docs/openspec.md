# How we plan changes (OpenSpec)

Use an OpenSpec change in `openspec/changes/<name>/` for a bigger change to **how the app behaves**: a new screen, a new rule (such as when reviews come back), a new CLI command, a change to stored data or sign-in.

Do not use OpenSpec for:

- **Content-only work**: a new shelf, a new topic, a new primer, cards, outlines, or fact checks. Follow [add-content.md](add-content.md). The plan for a shelf is its discipline file, its shelf index and its planned nodes in `library/`.
- Small fixes, copy changes and docs.

`openspec/specs/` describes how the app works now. It stays current only because each change is archived in the PR that builds it.

The CLI is global, not a repo dependency: `npm i -g @fission-ai/openspec` (`openspec --version` to check).
The Claude skills are in `.agents/skills/` and linked into `.claude/skills/` (same layout as the stocks repo).

## Flow: one change, one PR

1. **Propose:** `/openspec-propose "idea"` (or `openspec new change <name>`). It writes:
   - `proposal.md`: why, what changes, who it is for, what is out of scope
   - `design.md`: how, where data is stored, trade-offs
   - `specs/<capability>/spec.md`: requirements with scenarios (ADDED / MODIFIED / REMOVED)
   - `tasks.md`: checklist to build it. The last task is "Archive this change".
   - `testing.md`: a manual walk and acceptance cases (this repo's extra)
   - `summary.md`: a plain-language summary for the owner, written last (this repo's extra). When learners can see the change, it is also the first draft of the user guide page in `docs/guide/` (see docs/guide/README.md).
2. **Check:** `openspec validate <name> --strict`.
3. **Build:** `/openspec-apply-change <name>`. Tick tasks as they are done. Run `scripts/check.sh`.
4. **Archive in the same PR, just before merge:** `/openspec-archive-change <name>` (or `openspec archive <name> -y`). The spec deltas move into `openspec/specs/`, and the change folder moves to `openspec/changes/archive/`. Replace any `TBD` Purpose line in a new spec. Commit this to the PR branch, then merge. Do not open a separate PR to archive.

If work is too big for one PR, split it into smaller changes, one for each PR. Tasks that you leave for later (such as "needs a key") can stay unticked in the archived `tasks.md`; open a new change when you do them.

## The check

`scripts/check.sh` (so CI too) runs `scripts/check-openspec.ts`. It fails when:

- a change folder in `openspec/changes/` is already on the base branch (merged but not archived). On `main`, every change folder fails, so `openspec/changes/` on `main` holds only `archive/`.
- a change folder has the same name as an archived change (a leftover copy, for example from a merge).

To fix it, archive the change (step 4) or delete the leftover folder.

Useful commands: `openspec list`, `openspec show <name>`, `openspec status --change <name>`.

Project context and per-artifact rules are in `openspec/config.yaml`; `openspec instructions <artifact>` passes them to the agent.
