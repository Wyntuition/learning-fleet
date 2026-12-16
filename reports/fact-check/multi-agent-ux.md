# Fact check: Multi-Agent UX: Roles, Review and Patterns
Checked: 2026-12-16 by agent:fact-checker · File: library/agent-systems/multi-agent-ux.md
Summary: 2 fixed · 2 left for a person · body, quiz answers, Key References and 34 cards checked

Scope: each paper's year, authors and main finding were checked against its arXiv abstract (Constitutional AI, Lee et al., Self-Refine, Reflexion, Du et al., Liang et al., Huang et al., Sharma et al., Panickssery et al., Verga et al., Wang et al.). The Claude Code subagent quote and the `tools`, `disallowedTools` and `model` fields match code.claude.com/docs/en/sub-agents. The research-system figures (Opus 4 lead with Sonnet 4 subagents, 90.2% over single-agent Opus 4, about 15x the tokens of chats, CitationAgent, 13 June 2025) match Anthropic's post. Conductor runs Claude Code, Codex and other agents in parallel workspaces on a Mac (conductor.build/docs). Vibe Kanban creates a git worktree and branch for each workspace (vibekanban.com/docs/workspaces).

## Fixes to check by hand
- Constitutional AI: the primer said the revised outputs train the model "a method called RLAIF". In the paper the revised outputs are used for supervised fine-tuning; RLAIF is the second phase, where AI preference labels train a preference model used as the RL reward. Body, glossary and the `constitutional-loop` card now say this. Source: arxiv.org/abs/2212.08073.
- Vibe Kanban: the primer presented it as an active product. Bloop announced its shutdown on 10 April 2026; local workspaces keep working and the app continues as open source, community maintained. Body and reference now say this. Source: vibekanban.com/blog/shutdown, github.com/BloopAI/vibe-kanban.

## Not verified
- Vibe Kanban "task board": the shutdown post says remote kanban issues are removed; it is not clear how much of the board the local app keeps. The primer no longer calls it a task board in the reference.
- "Practitioners building coding agents reported the same effect: a review in the same thread rationalises the flaws it should find" has no named source.
