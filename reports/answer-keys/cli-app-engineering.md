# Answer-key check: Production CLI App Engineering
Checked: 2026-11-25 by agent:answer-key-checker · File: library/cli-applications/cli-app-engineering.md
Summary: 5 correct as written · 3 fixed · 1 primer edit · 0 prompts changed

## Q1 [explain] Why should a CLI distinguish exit code 1 from exit code 2?
Verdict: correct
Primer section: 1. Exit Codes
Sources: https://clig.dev/
Notes: clig.dev says to map non-zero codes to the most important failure modes. Exit 2 for misuse follows Bash builtins and getopt-style tools; BSD sysexits uses 64 instead, but the primer's convention is common and defensible. No change.

## Q2 [apply] `mycli status | jq .state` fails to parse, but `mycli status` alone looks fine. Cause and fix?
Verdict: fixed (incomplete)
Primer section: 2. stdout vs stderr; 11. Output Formats
Sources: https://clig.dev/
Notes: The key's cause (status text leaking to stdout) is the intended answer and correct. The scenario has a second defensible cause the key ignored: if `status` prints human-readable text by default, "looks fine" alone and fails in `jq`. A learner who says "it isn't emitting JSON; pass --json" would have been marked wrong. Rather than change the prompt and reset history, I added a sentence to the key accepting that cause (JSON mode is taught in §11).

## Q3 [apply] `delete` prompts "Are you sure? [y/N]" and runs in GitHub Actions. What should the CLI do?
Verdict: fixed (incomplete)
Primer section: 3. Input Modes
Sources: https://clig.dev/
Notes: Detecting non-TTY/CI and never blocking is right. But "fail with a clear error or use defaults" is weak for a destructive command, and it misses the standard practice. clig.dev: "If stdin is not an interactive terminal, skip prompting and just require those flags/args", with the convention of "requiring them to pass -f or --force". The key now says to require an explicit `--force`/`--yes` flag and otherwise fail with an error naming it. The primer body didn't teach this, so I added one sentence to §3.

## Q4 [misconception] "The config file setting should win over the --api-url flag the user typed."
Verdict: correct
Primer section: 5. Configuration Hierarchy
Sources: https://clig.dev/
Notes: clig.dev precedence, highest to lowest: flags, shell environment variables, project config, user config, system config. Matches the primer and key. No change.

## Q5 [explain] Why should signal cleanup have a shutdown timeout?
Verdict: correct
Primer section: 7. Signal Handling
Sources: https://clig.dev/
Notes: clig.dev: "If a user hits Ctrl-C during clean-up operations that might take a long time, skip them". The second-Ctrl-C force exit matches. No change.

## Q6 [apply] Rewrite `Error: ECONNREFUSED` to the primer's standard.
Verdict: correct
Primer section: 6. Error Messages
Sources: https://clig.dev/
Notes: Matches the primer's what/why/what-to-do template and its worked example. No change.

## Q7 [recall] What should `--version` print, and what must it never require?
Verdict: correct
Primer section: 13. Versioning & Self-Identification
Sources: https://clig.dev/
Notes: Version, commit, build date, and platform; no network or auth. Matches §13. This is primer-specific guidance rather than a standard, but it's clearly taught. No change.

## Q8 [explain] Why test the compiled binary rather than only the source?
Verdict: fixed (wrong)
Primer section: 12. Testing; 15. Distribution
Sources: https://clig.dev/
Notes: Minor overclaim. The key listed "broken flag parsing or exit codes" among bugs that "exist only in the packaged artifact". Flag-parsing and exit-code bugs can exist in source too; the point is that only an end-to-end subprocess run shows what users actually get. The key now separates packaging-only bugs (bundler, packaging) from end-to-end behavior (flags, exit codes).

Residual, not used by any key: the reference list is all pre-2025, which the existing `references.recent` warning already flags. I didn't add references.
