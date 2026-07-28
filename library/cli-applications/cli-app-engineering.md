# Production CLI App Engineering

A production CLI is software other people depend on. It runs in their terminals, their CI pipelines, their cron jobs, and their scripts. The bar is higher than "it works on my machine" — it must be **predictable**, **composable**, **debuggable**, and **trustworthy**.

---

## 1. Exit Codes

Your CLI's most important API is its exit code. Everything downstream — shell scripts, CI, process managers — branches on it.

| Code | Meaning |
|------|---------|
| `0` | Success |
| `1` | General error (your fault or theirs) |
| `2` | Usage error (bad args, missing required flags) |
| `3+` | Domain-specific (document these) |

**Rules:**
- Never exit 0 on failure. This is the single most common production CLI bug.
- Distinguish "I failed" (exit 1) from "you used me wrong" (exit 2). Scripts need to tell the difference.
- Document your exit codes. They are a public API.

---

## 2. stdout vs stderr

This is the Unix contract. Breaking it breaks composability.

- **stdout** — program output. The thing the user piped you for. Data, results, JSON, file contents.
- **stderr** — everything else. Progress bars, spinners, warnings, debug logs, prompts, banners.

If someone writes `mycli do-thing | jq .status`, your spinner text must not appear in the pipe. If you only remember one rule from this primer: **status to stderr, data to stdout**.

---

## 3. Input Modes

A production CLI must handle three input contexts:

| Mode | Detection | Behavior |
|------|-----------|----------|
| **Interactive TTY** | `process.stdin.isTTY` | Prompts, colors, spinners, rich formatting |
| **Piped / scripted** | `!process.stdin.isTTY` | No prompts (fail or use defaults), no color, machine-parseable output |
| **CI environment** | `CI=true` or known CI env vars | Like piped, plus: no update prompts, no interactive auth flows |

**Never block waiting for input in a non-TTY context.** A CI job that hangs because your CLI prompted for confirmation is a production incident.

---

## 4. Argument & Flag Design

**Conventions that users expect (and will be frustrated if you break):**

- Short flags are single dash, single letter: `-v`, `-f`
- Long flags are double dash, words: `--verbose`, `--force`
- `--` ends flag parsing: everything after is positional
- `--flag=value` and `--flag value` both work
- Boolean flags don't take values: `--verbose` not `--verbose=true`
- `-abc` expands to `-a -b -c`
- `--no-color` negates `--color`
- `--help` and `--version` always work, never require auth or network

**Subcommand design:**

```
mycli <noun> <verb> [flags]        # e.g. mycli cluster create --name foo
mycli <verb> <noun> [flags]        # e.g. mycli create cluster --name foo
```

Pick one pattern and be consistent. Noun-verb (`docker container ls`) scales better for large CLIs. Verb-noun (`kubectl get pods`) feels more natural for small ones.

**Reject unknown flags.** A typo in a flag should be an error, not silently ignored. Silent flag ignoring is a security and correctness hazard.

---

## 5. Configuration Hierarchy

Layer config with explicit, documented precedence:

```
CLI flags  (highest priority)
  ↓
Environment variables
  ↓
Project-local config file  (./.myclirc, ./mycli.config.json)
  ↓
User config file  (~/.config/mycli/config.json)
  ↓
System config  (/etc/mycli/config)
  ↓
Compiled defaults  (lowest priority)
```

**Rules:**
- Follow XDG Base Directory Spec on Linux (`$XDG_CONFIG_HOME`, defaulting to `~/.config/`). Respect `%APPDATA%` on Windows.
- Provide a `mycli config show` (or `--dump-config`) that prints the resolved configuration with secrets masked. This is the single most useful support tool.
- Validate config at load time, not at use time. A typo in a config file should produce a clear error immediately, not a cryptic failure three calls deep.

---

## 6. Error Messages

Bad error messages are the #1 cause of support tickets. Every error message should answer three questions:

1. **What happened?** — "Connection to api.example.com timed out after 30s"
2. **Why it matters** — "Cannot fetch cluster status"
3. **What to do** — "Check your network connection, or set --timeout to increase the limit"

```
# Bad
Error: ECONNREFUSED

# Good
Error: Cannot connect to api.example.com:443 (connection refused)
  The API server may be down, or a firewall may be blocking the connection.
  Try: mycli doctor --check-connectivity
```

**Additional rules:**
- Include the original error as a cause chain, but don't show raw stack traces to end users unless `--debug` is set.
- Use consistent prefixes: `Error:`, `Warning:`, `Note:` — so users and scripts can grep.
- Color errors red, warnings yellow — but only on TTY (see §8).

---

## 7. Signal Handling

| Signal | Source | Correct behavior |
|--------|--------|-----------------|
| `SIGINT` | Ctrl+C | Cancel current operation, clean up temp files, exit 130 |
| `SIGTERM` | `kill`, container stop | Graceful shutdown, flush state, exit 143 |
| `SIGHUP` | Terminal closed | Same as SIGTERM |
| `SIGPIPE` | Pipe consumer died (e.g. `mycli \| head`) | Exit silently, no error |

**Rules:**
- Always clean up temporary files, lock files, and child processes on any signal.
- Restore terminal state (raw mode, alternate screen, cursor visibility) before exit.
- Double Ctrl+C should force-exit immediately. Users expect this escape hatch.
- Set a shutdown timeout (e.g., 5s). If cleanup hangs, force exit. A CLI that won't die is worse than a CLI that doesn't clean up.

---

## 8. Color & Formatting

**The standard:** Respect `NO_COLOR` (no-color.org) and `FORCE_COLOR`. Check `TERM=dumb`. Auto-disable color when `!stdout.isTTY`.

**Provide an explicit override:** `--color` / `--no-color` flags that trump auto-detection.

**Accessibility:**
- Don't convey meaning through color alone. A red `✗` is fine; a red dot with no other indicator is not.
- Test your output with a color-blind simulator.
- Bold and dim are more universally supported than 256-color or truecolor.

---

## 9. Logging & Verbosity

**Standard levels:**

| Flag | What it shows |
|------|--------------|
| (default) | Results + errors + warnings |
| `-v` / `--verbose` | Above + operational info (what it's doing) |
| `--debug` | Above + internal state, HTTP traces, timing |
| `-q` / `--quiet` | Errors only. For scripting. |

**Rules:**
- Verbose/debug output goes to stderr. Always.
- Timestamps on debug output. When debugging a slow operation, you need to know *when* each step happened.
- In non-TTY mode, consider JSON-lines output (`--log-format json`) for machine parsing. Structured logs are far more useful than grep-able text in production.

---

## 10. Network Resilience

Any CLI that makes HTTP calls needs:

- **Timeouts on every request.** No HTTP call should be allowed to hang forever. Default 30s, configurable.
- **Retry with exponential backoff + jitter** on transient failures (429, 500, 502, 503, network errors). Respect `Retry-After` headers.
- **Connection error messages that help.** "Could not resolve host" → suggest checking DNS. "Certificate verify failed" → suggest checking proxy/corporate TLS inspection.
- **Proxy support.** Respect `HTTP_PROXY`, `HTTPS_PROXY`, `NO_PROXY`. Many corporate environments require this. Not supporting it is a deal-breaker for enterprise adoption.

---

## 11. Output Formats

A production CLI should offer at minimum:

| Format | When | Flag |
|--------|------|------|
| Human-readable (default) | Interactive use | (default) |
| JSON | Scripting, piping to `jq` | `--output json` or `--json` |
| Quiet/minimal | Scripting where you only need exit code | `-q` |

**Rules:**
- JSON output must be valid JSON. Not "JSON with log lines mixed in." This means JSON goes to stdout, everything else to stderr.
- JSON output should be stable — don't rename fields between versions without a deprecation period.
- Consider JSON Lines (one JSON object per line) for streaming output.
- Tables should respect terminal width. Truncate or wrap, don't let columns overflow.

---

## 12. Testing

| Layer | What it catches | Example |
|-------|----------------|---------|
| **Unit** | Logic bugs | Config parsing, argument validation |
| **Integration** | Wiring bugs | "Does the retry wrapper actually retry?" |
| **CLI (subprocess)** | Packaging bugs, flag parsing, exit codes | Invoke the compiled binary, assert on stdout/stderr/exit code |
| **Snapshot** | Accidental output changes | `--help` text, error messages, formatted output |

**CLI-specific testing concerns:**
- Test both TTY and non-TTY modes. Behavior should differ.
- Test signal handling. Send SIGINT to the process and verify cleanup happened.
- Test with `--color` and `--no-color`. Escape codes in output break script consumers.
- Test the compiled/packaged binary, not just the source. Bundler bugs are real.

---

## 13. Versioning & Self-Identification

- `--version` prints version and exits. Always. No network call. No auth check.
- Include the version in crash reports, `--debug` output, and HTTP `User-Agent` headers.
- Use semantic versioning. CLI users pin versions in scripts and CI. Breaking changes in minor versions cause real damage.
- `--version` should include enough to reproduce: version, commit hash, build date, platform.

```
mycli 2.4.1 (commit abc1234, built 2026-04-01, linux/amd64)
```

---

## 14. Diagnostics

Every production CLI needs a **doctor command** — a single invocation that:

1. Prints system info (OS, shell, terminal, locale)
2. Shows resolved config (with secrets masked)
3. Checks connectivity to required services
4. Verifies dependencies/runtimes are installed and compatible
5. Reports any detected issues with suggested fixes

This command must work without auth, without network (where possible), and without a valid config file. It's the thing you ask users to run in every bug report.

---

## 15. Distribution

| Channel | Audience | Maintenance cost |
|---------|----------|-----------------|
| Direct binary download | Everyone | Low |
| Homebrew (tap) | macOS/Linux developers | Low |
| npm/pip/cargo install | Language-specific users | Low |
| apt/yum/rpm | Linux sysadmins | Medium |
| Scoop/winget/Chocolatey | Windows users | Medium |
| Docker image | CI, container-native orgs | Low |
| Shell one-liner install | Quick onboarding | Low |

**Rules:**
- Sign your binaries (GPG or Sigstore). Unsigned binaries trigger OS warnings and are rejected by security-conscious orgs.
- Provide checksums (SHA256) for every downloadable artifact.
- Test your install path on a clean machine. "Works after `brew install`" and "works after building from source with all dev deps" are different things.
- Shell completion scripts (`bash`, `zsh`, `fish`) are a significant quality-of-life feature. Generate them from your flag definitions.

---

## 16. Security

- **Never log secrets.** Mask API keys, tokens, passwords in all output modes including `--debug`. Mask env vars whose names contain `KEY`, `SECRET`, `TOKEN`, `PASSWORD`.
- **Validate all inputs.** CLI flags, config file values, stdin data. Untrusted input from config files is a real attack vector.
- **Least privilege.** Don't request permissions you don't need. Don't store secrets when you can delegate to the OS keychain or credential helpers.
- **Dependency hygiene.** Audit your supply chain. A CLI binary is a high-value target — it runs with the user's full permissions.
- **Lock files and temp files.** Use `mktemp` equivalents (not predictable paths). Clean up on exit. Don't create world-readable files containing sensitive data.

---

## The Checklist

```
[ ] Exit codes are correct and documented
[ ] stdout is data, stderr is everything else
[ ] Works non-interactively (no prompts in pipes/CI)
[ ] Unknown flags are rejected
[ ] Errors say what happened, why, and what to do
[ ] SIGINT/SIGTERM clean up and exit promptly
[ ] Double Ctrl+C force-exits
[ ] Respects NO_COLOR, TERM=dumb, and !isTTY
[ ] --verbose, --debug, --quiet all work
[ ] All HTTP calls have timeouts and retries
[ ] Proxy env vars are respected
[ ] JSON output mode exists and is valid JSON
[ ] --help documents every flag and env var
[ ] --version works offline, shows commit hash
[ ] Config is validated at load time
[ ] A doctor/diagnostics command exists
[ ] Secrets are never logged
[ ] Binaries are signed and checksummed
[ ] Tested as a compiled binary, not just source
[ ] Shell completions are available
```
