---
type: primer
title: "Multi-Agent UX: Roles, Review and Patterns"
status: review
node: ai-engineering.multi-agent-ux
written: 2026-12-15
reviews:
  - date: 2026-12-16
    by: agent:fact-checker
    scope: facts
    notes: Checked papers, Claude Code docs, Anthropic research post, tools and
      cards against sources. 2 fixed, 2 left for a person; see
      reports/fact-check/multi-agent-ux.md.
---
# Multi-Agent UX: Roles, Review and Patterns

When you work with more than one agent, two design questions come up at once. The first is how the work is split: which agent makes, which agent checks, and what each one is allowed to see. The second is how a person lives with the result: where they watch, when they are asked to decide, and how they trust a verdict they did not produce. This primer calls the answers to both questions **multi-agent UX**.

The best-known pattern is the one practitioners sometimes call an "isolated critic thread": a builder agent makes something, and a separate reviewer, with a fresh context and read-only tools, judges it. That name is not a formal standard. It joins two older ideas: the **critic** role from reinforcement learning and LLM self-critique research, and **context isolation** from coding-agent tools. This primer traces both ideas, names the standard terms you will meet, and then gives the patterns that fit different kinds of work.

Sister primers: [Agent Swarms and Fleets](agent-swarms-and-fleets.md) covers the architecture and protocols of multi-agent systems. [Evaluation and Testing](evaluation-and-testing.md) covers LLM-as-judge and evals, which a critic agent uses at run time.

---

## I. What Multi-Agent UX Is

### Two questions: the split and the person

A multi-agent design answers two questions. **How is the work split?** This covers the roles, what each agent sees (its context), what each agent may do (its tools), and how results flow between them. **Where is the person?** This covers what the person sees, when the system stops for them, and what they must do to approve or redirect it.

Together, the answers are the system's **multi-agent UX**. The two questions depend on each other. Example: if a reviewer agent finds three problems, the person must see those problems in a form they can check quickly. If the findings are a wall of text, the person stops reading them, and the review adds cost but no safety.

### Roles, not only agents

A **role** is a job with a clear output: plan, build, review, research, decide, approve. An agent is a model call with a prompt, a context and tools. One agent can play many roles, and one role can use many agents.

The useful unit is the role. Example: "builder" and "reviewer" are two roles. You can give them to one model in one conversation, or to two models in two separate contexts. The rest of this primer shows why the second choice usually gives a better review.

---

## II. Where the Critic Role Comes From

### Actor and critic in reinforcement learning

The word **critic** comes from reinforcement learning (RL). Barto, Sutton and Anderson (1983) described an **actor-critic** design: the **actor** chooses actions, and a separate **critic** estimates how good the current situation is and sends a learning signal back to the actor. The key idea is a split between the part that acts and the part that judges.

LLM systems borrow the name, not the maths. In an LLM workflow, the "actor" or **generator** writes an answer or a change, and the "critic" reads it and says what is wrong.

### Generate, critique, revise

Constitutional AI (Bai et al., Anthropic, 2022) made the **generate–critique–revise** loop well known for language models. A model writes a response, a second prompt critiques it against a written list of principles (the "constitution"), and the model revises it. The revised outputs then fine-tune the model. In a second phase, an AI model judges which of two answers is better, and those AI preference labels train a reward model for reinforcement learning. This second phase is called RL from AI feedback (**RLAIF**). Lee et al. (Google, 2023) compared RLAIF with RL from human feedback and found similar quality on summarisation and dialogue.

Self-Refine (Madaan et al., 2023) used the same loop at run time, with no training: the same model drafts, gives itself feedback, and refines. It improved many tasks, but the critic was the same model in the same context. Section III shows why that is a weak point.

### Reflexion and multi-agent debate

**Reflexion** (Shinn et al., 2023) adds memory to the loop. After a failed attempt, the agent writes a short verbal reflection on what went wrong and keeps it for the next try. On coding tasks the signal often comes from running tests, so the critic is grounded in an outside fact, not only in the model's opinion.

**Multi-agent debate** (Du et al., 2023) gives the same question to several model instances. Each one answers, reads the others' answers, and updates its own over a few rounds. This improved factual accuracy and maths reasoning compared with one model answering alone. Liang et al. (2023) named the failure that debate fixes: **degeneration of thought**. Once a single model is confident in an answer, asking it to reflect seldom makes it change its mind; a second agent with another view can.

---

## III. Why Isolate the Reviewer

### A model checking itself

Asking a model "double-check your work" in the same conversation is weak. Huang et al. (2023) found that without outside feedback, LLMs often fail to correct their own reasoning, and self-correction can make answers worse. Two biases add to this. **Sycophancy** (Sharma et al., 2023) is the tendency of assistants trained with human feedback to agree with what the conversation already says. **Self-preference bias** (Panickssery et al., 2024) is the tendency of an LLM judge to rate its own outputs higher than others' outputs of equal quality.

In a builder's conversation, the reviewer also sees the builder's reasoning: the plan, the guesses, the "this should work". That text **anchors** the review. The reviewer tends to accept the builder's assumptions instead of testing them. Practitioners building coding agents reported the same effect: a review in the same thread rationalises the flaws it should find.

### The fresh-context subagent

A **fresh-context subagent** is a reviewer that starts with an empty conversation. It gets only what it needs to judge: the spec (what was asked) and the artifact (for code, the git diff). It does not get the builder's chat history or scratchpad.

This is cheap to build in current tools. In Claude Code, each subagent "runs in its own context window with a custom system prompt, specific tool access, and your permission rules" (Claude Code docs, 2026). Example: after a builder agent finishes a change, the harness starts a reviewer subagent with the prompt "Here is the task description and the diff. Find bugs. Do not fix them." The reviewer cannot see why the builder thought the change was right, so it must check the change on its own.

| | Same-thread self-check | Fresh-context reviewer |
|---|---|---|
| Sees builder's reasoning | Yes | No |
| Sees the spec and the diff | Yes | Yes |
| Anchoring and sycophancy risk | High | Lower |
| Cost | One more turn | One more context: re-reads the files it needs |

### The read-only reviewer

A **read-only reviewer** has tools to read files, search and run tests, but no tools to edit, commit or deploy. This does two things. It stops the reviewer from "fixing" a problem quietly, which would hide the finding from the person. It also keeps the roles clean: the reviewer's output is a list of findings, and the builder or the person decides what to change.

In Claude Code you set this with a subagent's `tools` list (allow only read and search tools) or its `disallowedTools` list. A git **worktree** gives a second kind of isolation: each agent works in its own checkout of the repository, so parallel agents do not overwrite each other's files.

### Cross-model verification

**Cross-model verification** uses a model from a different family as the critic: for example, Claude builds and a GPT or Gemini model reviews, or the reverse. Models from one family share training data and habits, so they tend to share blind spots. A second family is less likely to make the same mistake and less likely to favour the first model's style. Verga et al. (2024) showed a related result for judging: a "jury" of several smaller models from different families agreed with human judgments better than one large judge, and with less bias toward its own family.

Multi-model tools make this easy to try. Vibe Kanban, for example, runs Claude Code, Codex, Gemini CLI and other coding agents, each in its own workspace backed by a git worktree. Its company, Bloop, stopped work on it in April 2026; the open-source app continues as a community project (Vibe Kanban, 2026). Cross-model review is not always better: a weaker model as critic raises noise. Use it where shared blind spots are the main risk.

### Standard terms for the pattern

"Isolated critic thread" is a descriptive phrase, not an industry term. When you look for documentation or papers on this pattern, search for these names:

| Term | Where you see it | What it stresses |
|---|---|---|
| Generator–critic (or actor–critic) | LLM design patterns, eval guides, RL | The two-role split: make vs judge |
| Evaluator–optimizer loop | Anthropic, *Building Effective Agents* (2024) | Iterate until the evaluator's criteria pass |
| Adversarial review / red-team agent | Security audits, PR review pipelines | The reviewer's job is to break it, not summarise it |
| Fresh-context subagent / read-only reviewer | Claude Code subagents, LangGraph subgraphs, editor agent modes | Isolation: no builder memory, no write tools |
| Cross-model verification | Multi-model harnesses and CI review bots | Different model families to avoid shared blind spots |

---

## IV. The Building Blocks

### Evaluator–optimizer loop

The **evaluator–optimizer** workflow is one of the five workflows in Anthropic's *Building Effective Agents* (Schluntz and Zhang, 2024). One LLM call generates; another evaluates against clear criteria and gives feedback; the loop repeats until the criteria pass or a limit is reached. It works best when the criteria are clear and when feedback measurably improves the output, as a human editor's notes would.

```mermaid
flowchart TD
  A[Task and acceptance criteria] --> B[Generator drafts]
  B --> C[Evaluator checks against criteria]
  C -->|Pass| D[Output]
  C -->|Fail with feedback| B
  C -->|Limit reached| E[Ask a person]
```

Always set a stop rule: a maximum number of rounds, and a path to a person when the loop does not converge. Without it, two agents can argue for ever.

### Adversarial review

In **adversarial review**, the critic's prompt sets the goal "find what is wrong", not "review this". The reviewer is told to write failing cases, edge cases or attack paths, and to report only findings it can show. A **red-team agent** is the security form: it tries to break the system, for example with prompt injection or abuse of a tool.

The framing matters because a reviewer prompt that asks for a summary gets a summary. Example: "Review this PR" often returns "Looks good, nice structure". "List up to five ways this change can fail in production, each with the input that triggers it" returns findings you can check.

### Parallel attempts: best-of-N

In **best-of-N**, several agents try the same task on their own, and a selector picks the best result. The selector can be tests, a judge model, or a person. Some cloud coding agents let the person ask for several versions of a change and pick one. **Self-consistency** (Wang et al., 2022) is the simplest form: sample many answers and keep the most common one.

Best-of-N trades tokens for reliability. It fits tasks where one try often fails, where trying is cheap, and where checking is easy, such as code with good tests.

### Debate, council and jury

A **council** asks several models the same question and then combines their answers. In Andrej Karpathy's open-source *LLM Council* (2025), each model answers first; then each model ranks the others' answers with the authors' names hidden, so it cannot favour a model it knows; then a "chairman" model writes the final answer from all of them.

| Form | How the agents interact | Best for |
|---|---|---|
| Debate | Read each other's answers and revise over rounds | Reasoning and fact questions |
| Council | Answer, anonymised peer ranking, chairman synthesis | Open questions, advice, design choices |
| Jury | Independent votes, combined by a rule | Grading and classification |

### Orchestrator with parallel workers

An **orchestrator** splits a task, sends parts to workers in parallel, and combines their results. Anthropic's research system (2025) uses a lead agent that plans and starts subagents that each search one direction, and a separate citation step that checks claims against sources. Anthropic reported that this beat a single agent by 90.2% on its internal research eval, but used about 15 times the tokens of a chat. The [Agent Swarms and Fleets](agent-swarms-and-fleets.md) primer covers this pattern in depth.

```mermaid
flowchart TD
  L[Lead agent: plan] --> W1[Worker 1]
  L --> W2[Worker 2]
  L --> W3[Worker 3]
  W1 --> S[Lead agent: combine]
  W2 --> S
  W3 --> S
  S --> V[Verifier: check claims]
```

### The human gate

A **human gate** is a point where the system stops and waits for a person to approve. Put a gate before steps that cannot be undone: a deploy, a payment, an email to a customer, a bulk delete. Put no gate on steps that can be undone and are checked by an agent, or the person drowns in approvals.

A gate is a role like any other. The person is the final critic, and the system should give them what a good critic needs: the request, the result, the reviewer's findings, and a clear yes/no.

---

## V. Patterns for Kinds of Work

### Writing code

The common code pattern is **plan → build → isolated review → fix → human merge**.

1. A planner (or the person) writes a short spec.
2. A builder implements it in its own git worktree.
3. A fresh-context, read-only reviewer gets the spec and the diff and lists findings, each with a file, a line and a reason. A different model family can play this role.
4. The builder fixes the findings it agrees with and replies to the rest.
5. Tests and CI run. A person reviews the pull request and merges.

Variants: a separate test-writer agent that writes tests from the spec before it sees the code (so the tests do not copy the code's mistakes); and parallel builders, each in its own worktree, on independent tasks. Tools such as Conductor and Vibe Kanban show each parallel agent as a workspace or a card, with its diff, so the person reviews many changes from one screen.

### Research

The research pattern is **orchestrator + parallel searchers + citation checker**. The lead agent splits the question into directions; searchers work in parallel with separate contexts; the lead combines; a checker confirms that each claim matches its source. The person sees a report with sources and is asked only when the question is unclear.

Example: "Compare three vector databases for our use." The lead starts one searcher per database and one on benchmarks. Each returns a short summary with links. The checker removes any claim that its link does not support.

### Writing and fact checking

The editorial pattern is **drafter → editor → fact-checker**, a pipeline that copies how a newsroom works. The drafter writes; the editor checks structure, tone and the brief; the fact-checker, with a fresh context and web search, checks each date, name and number against a source and writes a report. The person signs off on what the checker could not confirm.

The important detail is that the fact-checker does not see the drafter's notes. If it did, it would tend to trust the same source that caused the error.

### Decisions and analysis

For a decision, the pattern is **independent views → structured disagreement → synthesis → person decides**. Use a council for open questions, a debate for questions with a right answer, or a **devil's advocate** agent whose only job is to argue against the leading option.

Example: "Should we move from Postgres to a document store?" Two agents argue for and against with evidence; a third summarises the strongest point on each side and the facts that would change the answer. The person decides. The agents' job is to make the trade-off clear, not to choose.

### Operations and risky actions

For changes to live systems, the pattern is **propose → check → approve → execute → verify**. A planner agent proposes a change with its plan and its rollback. A checker agent tests it against policy (for example, "no change to production data without a backup"). A person approves. An executor agent with narrow permissions does the change. A verifier agent confirms the result. This copies the **two-person rule** from operations: no single actor both proposes and approves a dangerous action.

### Support and conversation

For conversations with users, the pattern is **triage router + specialists with handoff**. A router agent reads the request and hands control to a specialist (billing, technical, account). A **handoff** passes the conversation, so the user talks to one specialist at a time. The UX rule: the user must not have to repeat themselves, so the handoff must carry a summary of the conversation so far, and the user must always have a path to a person.

### Choosing a pattern

| Kind of work | Main risk | Pattern | Where the person sits |
|---|---|---|---|
| Code change | Bugs the builder cannot see | Builder + fresh-context reviewer (+ tests) | Reviews and merges the PR |
| Research | Missed sources, wrong claims | Orchestrator + parallel searchers + citation check | Reads the report |
| Content | Factual errors | Drafter → editor → fact-checker | Signs off on open items |
| Decision | Groupthink, one-sided view | Council, debate or devil's advocate | Makes the decision |
| Operations | Damage that cannot be undone | Propose → check → approve → execute → verify | Approves before execute |
| Conversation | Wrong answer to a user | Router + specialists + handoff | Takes over on request |
| Hard task, cheap to check | One try often fails | Best-of-N with tests or judge | Picks, or accepts the top result |

---

## VI. The Human Side of the UX

### Where the person sits

Parasuraman, Sheridan and Wickens (2000) described levels of automation: from the human doing everything, to the machine suggesting, to the machine acting and informing the human, to the machine acting alone. Agent practice uses three short names:

- **Human-in-the-loop**: the system stops and waits for the person at set points. Use it for actions that cannot be undone.
- **Human-on-the-loop**: the system acts on its own, and the person watches and can stop or correct it. Use it for actions that can be undone.
- **Human-out-of-the-loop**: the system acts with no person. Use it only where errors are cheap and checks are automatic.

A good design chooses the level per action, not per system. The same agent can deploy only with approval but edit files freely.

### Surfaces: where the work shows up

Multi-agent work needs a place where the person can see it. Common **surfaces**:

| Surface | What the person sees | Good for |
|---|---|---|
| Chat | One conversation with a lead agent | Short tasks, one at a time |
| Task board (kanban) | A card per agent task, with status | Many parallel tasks |
| Pull request | The diff, the reviewer's comments, the CI result | Code, with a merge gate |
| Thread per task | A running checklist and the final result | Long tasks that run while the person is away |
| Report | A finished document with sources | Research and analysis |

The rule: one task, one place. The person must know where to look for a result and where to answer a question.

### Attention is the scarce resource

With many agents, the person's attention, not tokens, limits throughput. Design for **asynchronous** work: agents run in the background and ask for the person only when they need a decision, have a result, or are blocked. Each request should carry what the person needs to answer it at once: the question, the options, and a recommendation.

Example: an agent that posts "Step 3 of 7 done" every few minutes trains the person to ignore its messages. An agent that posts once, "Ready to merge: tests pass, reviewer found nothing blocking, one open question below", gets read.

### Automation bias and rubber-stamping

**Automation bias** is the tendency of people to accept a system's output without checking it, even when they have the information to see it is wrong (Parasuraman and Manzey, 2010). A human gate that shows "Reviewer: approved ✓" invites a click on Approve. The gate then adds delay but no safety.

To keep the person engaged, show the evidence, not only the verdict: what the reviewer checked, what it found, and what it could not check. Make the person confirm the risky part, not the whole thing.

### Make the critic's verdict legible

A critic's output is only useful if someone can act on it. Ask the reviewer for **structured findings**: each finding has a location, a severity, the evidence, and (if it can) a test or input that shows the problem. Ask it to say "no findings" plainly when there are none, and to list what it did not check.

Example of a good finding: "`auth.ts:42`, high: the token expiry check uses `<` instead of `<=`, so a token is accepted for one extra second. Test: a token with `exp` equal to now passes." The builder can fix it, and the person can check it in seconds.

---

## VII. Where to Start

Start with the smallest pattern that adds an independent check:

1. **Write the spec down.** A critic can only judge against criteria it can see.
2. **Add one fresh-context, read-only reviewer** after your builder. Give it the spec and the artifact (the diff), nothing more. Ask for structured findings.
3. **Ground the critic.** Let it run tests, open sources, or execute code, so its verdict rests on facts, not only opinion.
4. **Put one human gate** before the first step that cannot be undone.
5. **Measure.** Track how many of the reviewer's findings were real, and how many real bugs it missed. Add cross-model review, best-of-N or a council only when the data shows a gap they fill.

---

## VIII. Anti-Patterns

- **"Check your own work" in the same thread.** The model sees its own reasoning and tends to agree with it. Use a fresh context.
- **A reviewer that can edit.** It fixes quietly, and the person never learns what was wrong. Keep reviewers read-only.
- **A critic with no criteria.** "Review this" gets "looks good". Give the spec and a clear job: find failures.
- **Loops with no stop rule.** Builder and critic argue for many rounds and spend tokens. Cap the rounds and escalate.
- **Agents for show.** Five personas that all read the same context and agree add cost, not independence. Independence comes from different context, tools, evidence or model, not a different name.
- **Approval for everything.** The person stops reading and clicks Approve. Gate only what cannot be undone.
- **Verdict without evidence.** A green tick invites rubber-stamping. Show findings and what was not checked.
- **No single place to look.** Results scattered over chats, logs and emails. One task, one surface.
- **Multi-agent where one agent works.** Cognition's "Don't Build Multi-Agents" (Yan, 2025) warns that splitting a task across agents that cannot see each other's decisions leads to conflicting work. Split review from building; do not split one tightly coupled build into parallel pieces.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-engineering.multi-agent-ux` to record how you did and schedule reviews.

1. [recall] "Isolated critic thread" combines two older ideas. What are they, and where does each come from?
   <details><summary>Answer</summary>

   The critic role, from actor-critic reinforcement learning (Barto, Sutton and Anderson, 1983) and from LLM generate-critique-revise work such as Constitutional AI, Reflexion and multi-agent debate. And context isolation, from coding-agent tools, where a reviewer runs in a fresh context (a subagent or a separate worktree) without the builder's conversation.
   </details>

2. [explain] Why is a reviewer that runs in the builder's own conversation weaker than a fresh-context reviewer?
   <details><summary>Answer</summary>

   It sees the builder's reasoning and assumptions, which anchor the review. Models also show sycophancy (they agree with what the conversation already says) and self-preference (they rate their own outputs higher). Huang et al. (2023) found that without outside feedback, models often fail to correct their own reasoning. A fresh-context reviewer gets only the spec and the artifact, so it must check the work on its own.
   </details>

3. [apply] Your team's code reviewer agent often "fixes" small problems itself before reporting "no issues". What is wrong, and what do you change?
   <details><summary>Answer</summary>

   The reviewer has write tools, so it hides findings by fixing them, and the person never learns what was wrong. Make it read-only (only read, search and test tools), and ask for structured findings: location, severity, evidence. The builder or the person then decides what to change.
   </details>

4. [apply] You must fact-check 30 history primers. Which pattern fits, and what must the fact-checker not see?
   <details><summary>Answer</summary>

   The editorial pipeline: drafter, editor, then a fresh-context fact-checker with web search that checks each date, name and number against a source and writes a report; a person signs off on what it could not confirm. The fact-checker must not see the drafter's notes or sources list as trusted input, or it will tend to trust the same source that caused an error.
   </details>

5. [misconception] "If we give five agents different persona names, such as Architect, Tester and Skeptic, we get five independent reviews." What is wrong with this?
   <details><summary>Answer</summary>

   A name does not make a view independent. If all five read the same context, use the same model and have the same evidence, they share the same anchors and blind spots and tend to agree. Independence comes from a different context, different tools or evidence (such as running tests), or a different model family.
   </details>

6. [explain] When does cross-model verification help, and when can it hurt?
   <details><summary>Answer</summary>

   It helps when shared blind spots are the main risk: models from one family share training data and habits, so a model from another family is less likely to make the same mistake or to favour the first model's style. It can hurt when the second model is weaker for the task, because a weak critic adds false findings (noise) that the builder or the person must sort out.
   </details>

7. [apply] An agent will run a database migration on production. Design the steps and say where the person sits.
   <details><summary>Answer</summary>

   Propose, check, approve, execute, verify. A planner proposes the migration with a rollback plan; a checker tests it against policy (for example, a backup exists); a person approves (human-in-the-loop, because the step cannot easily be undone); an executor with narrow permissions runs it; a verifier confirms the result. This follows the two-person rule.
   </details>

8. [misconception] "A human approval step makes any agent workflow safe." Why is this not true?
   <details><summary>Answer</summary>

   Automation bias: people tend to accept a system's output without checking it. If the gate shows only a green verdict, or if the person must approve many routine steps, they rubber-stamp it. A gate adds safety only when it is reserved for steps that cannot be undone and shows the evidence: what was checked, what was found, and what was not checked.
   </details>

---

## Key References

### The critic role

- **Barto, Sutton and Anderson.** "Neuronlike adaptive elements that can solve difficult learning control problems." *IEEE Transactions on Systems, Man, and Cybernetics*, 1983. The original actor-critic design.
- **Bai et al. (Anthropic).** "Constitutional AI: Harmlessness from AI Feedback." 2022. [arxiv.org/abs/2212.08073](https://arxiv.org/abs/2212.08073). Generate, critique against principles, revise; RLAIF.
- **Lee et al. (Google).** "RLAIF vs. RLHF: Scaling Reinforcement Learning from Human Feedback with AI Feedback." 2023. [arxiv.org/abs/2309.00267](https://arxiv.org/abs/2309.00267).
- **Madaan et al.** "Self-Refine: Iterative Refinement with Self-Feedback." 2023. [arxiv.org/abs/2303.17651](https://arxiv.org/abs/2303.17651).
- **Shinn et al.** "Reflexion: Language Agents with Verbal Reinforcement Learning." 2023. [arxiv.org/abs/2303.11366](https://arxiv.org/abs/2303.11366).
- **Du et al.** "Improving Factuality and Reasoning in Language Models through Multiagent Debate." 2023. [arxiv.org/abs/2305.14325](https://arxiv.org/abs/2305.14325).
- **Liang et al.** "Encouraging Divergent Thinking in Large Language Models through Multi-Agent Debate." 2023. [arxiv.org/abs/2305.19118](https://arxiv.org/abs/2305.19118). Names degeneration of thought.

### Why isolate the reviewer

- **Huang et al.** "Large Language Models Cannot Self-Correct Reasoning Yet." 2023. [arxiv.org/abs/2310.01798](https://arxiv.org/abs/2310.01798).
- **Sharma et al. (Anthropic).** "Towards Understanding Sycophancy in Language Models." 2023. [arxiv.org/abs/2310.13548](https://arxiv.org/abs/2310.13548).
- **Panickssery, Bowman and Feng.** "LLM Evaluators Recognize and Favor Their Own Generations." 2024. [arxiv.org/abs/2404.13076](https://arxiv.org/abs/2404.13076).
- **Verga et al.** "Replacing Judges with Juries: Evaluating LLM Generations with a Panel of Diverse Models." 2024. [arxiv.org/abs/2404.18796](https://arxiv.org/abs/2404.18796).
- **Anthropic.** Claude Code docs, "Create custom subagents." 2026. [code.claude.com/docs/en/sub-agents](https://code.claude.com/docs/en/sub-agents). Own context window, `tools` and `disallowedTools`, model per subagent.

### Patterns and systems

- **Schluntz and Zhang (Anthropic).** "Building Effective Agents." December 2024. [anthropic.com/engineering/building-effective-agents](https://www.anthropic.com/engineering/building-effective-agents). The evaluator-optimizer and orchestrator-workers workflows.
- **Anthropic.** "How we built our multi-agent research system." June 2025. [anthropic.com/engineering/multi-agent-research-system](https://www.anthropic.com/engineering/multi-agent-research-system). Lead agent, parallel subagents, citation step; 90.2% gain, about 15x tokens.
- **Yan (Cognition).** "Don't Build Multi-Agents." June 2025. [cognition.ai/blog/dont-build-multi-agents](https://cognition.ai/blog/dont-build-multi-agents). The case for shared context and against splitting coupled work.
- **Wang et al.** "Self-Consistency Improves Chain of Thought Reasoning in Language Models." 2022. [arxiv.org/abs/2203.11171](https://arxiv.org/abs/2203.11171).
- **Karpathy.** *LLM Council*. 2025. [github.com/karpathy/llm-council](https://github.com/karpathy/llm-council). First opinions, anonymised peer ranking, chairman synthesis.
- **Vibe Kanban.** 2026. [vibekanban.com](https://www.vibekanban.com/). Runs many coding agents, each in its own workspace with its own git worktree and branch, with diff review. Bloop announced its shutdown on 10 April 2026; the app is now open source and community maintained ([announcement](https://vibekanban.com/blog/shutdown)).
- **Conductor.** 2026. [conductor.build](https://www.conductor.build/). Runs parallel coding agents in separate workspaces on a Mac.

### The human side

- **Parasuraman, Sheridan and Wickens.** "A Model for Types and Levels of Human Interaction with Automation." *IEEE Transactions on Systems, Man, and Cybernetics, Part A*, 2000.
- **Parasuraman and Manzey.** "Complacency and Bias in Human Use of Automation: An Attentional Integration." *Human Factors*, 2010.

---

## Glossary

| Term | Definition |
|------|-----------|
| **Multi-agent UX** | How work is split among agents and how a person sees, steers and approves it |
| **Role** | A job with a clear output (plan, build, review, approve); one agent can play several |
| **Actor-critic** | RL design where an actor chooses actions and a separate critic judges them |
| **Generator** | The agent or call that makes the artifact |
| **Critic** | The agent or call that judges the artifact and reports what is wrong |
| **Generate–critique–revise** | A loop where a model drafts, a critique is written, and the draft is revised |
| **RLAIF** | Reinforcement learning from AI feedback: an AI model's preference labels train a reward model for RL |
| **Reflexion** | An agent writes a verbal reflection after a failure and uses it on the next try |
| **Multi-agent debate** | Several instances answer, read each other, and revise over rounds |
| **Degeneration of thought** | A confident model seldom changes its answer when asked to reflect alone |
| **Sycophancy** | A model's tendency to agree with what the conversation already says |
| **Self-preference bias** | An LLM judge rates its own outputs higher than equal outputs of others |
| **Fresh-context subagent** | A reviewer that starts with no chat history, only the spec and the artifact |
| **Read-only reviewer** | A reviewer with read, search and test tools but no edit or deploy tools |
| **Cross-model verification** | Using a model from another family as the critic to avoid shared blind spots |
| **Evaluator–optimizer** | A loop where one call generates and another evaluates until criteria pass |
| **Adversarial review** | A review whose goal is to find failures, not to summarise |
| **Best-of-N** | Several independent attempts; tests, a judge or a person picks the best |
| **Council** | Several models answer, rank each other anonymously, and a chairman combines |
| **Human gate** | A point where the system stops for a person's approval |
| **Human-in-the-loop / on-the-loop** | The person approves before an action / watches and can stop it |
| **Surface** | The place where a person sees agent work: chat, board, PR, thread, report |
| **Automation bias** | People's tendency to accept an automated output without checking it |
| **Structured findings** | Review output with location, severity, evidence and a reproducing test |
