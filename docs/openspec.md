# How we plan changes (OpenSpec)

Bigger changes start as an OpenSpec change in `openspec/changes/<name>/`. Small fixes do not need one.

The CLI is global, not a repo dependency: `npm i -g @fission-ai/openspec` (`openspec --version` to check).
The Claude skills are in `.agents/skills/` and linked into `.claude/skills/` (same layout as the stocks repo).

## Flow

1. **Propose:** `/openspec-propose "idea"` (or `openspec new change <name>`). It writes:
   - `proposal.md`: why, what changes, who it is for, what is out of scope
   - `design.md`: how, where data is stored, trade-offs
   - `specs/<capability>/spec.md`: requirements with scenarios (ADDED / MODIFIED / REMOVED)
   - `tasks.md`: checklist to build it
   - `testing.md`: a manual walk and acceptance cases (this repo's extra)
   - `summary.md`: a plain-language summary for the owner, written last (this repo's extra). When learners can see the change, it is also the first draft of the user guide page in `docs/guide/` (see docs/guide/README.md).
2. **Check:** `openspec validate <name> --strict`.
3. **Build:** `/openspec-apply-change <name>`. Tick tasks as they are done. Run `bun run typecheck && bun test`.
4. **Archive** after merge: `/openspec-archive-change <name>`. The spec deltas move into `openspec/specs/`, which then describe how the app works now.

Useful commands: `openspec list`, `openspec show <name>`, `openspec status --change <name>`.

Project context and per-artifact rules are in `openspec/config.yaml`; `openspec instructions <artifact>` passes them to the agent.
