#!/usr/bin/env bash
# All checks before a merge or a deploy: typecheck, tests, and the user guide check.
# CI runs this script, deploy.sh runs it, and agents run it before they say work is done.
#
#   scripts/check.sh                 everything; the guide check compares with origin/main
#   scripts/check.sh --base REF      compare the guide check with another base (CI passes the PR's base)
#   scripts/check.sh --no-guide      skip only the "changed the UI, so change the guide" rule
#                                    (same as the no-guide PR label in CI)
set -euo pipefail
cd "$(dirname "$0")/.."

GUIDE_ARGS=()
while [[ $# -gt 0 ]]; do
  case "$1" in
    --base) GUIDE_ARGS+=(--base "$2"); shift ;;
    --no-guide) GUIDE_ARGS+=(--no-guide) ;;
    *) echo "Unknown option: $1" >&2; exit 2 ;;
  esac
  shift
done

echo "== typecheck"
bun run typecheck
echo "== tests"
bun test
echo "== user guide"
bun scripts/check-guide.ts "${GUIDE_ARGS[@]+"${GUIDE_ARGS[@]}"}"
echo "All checks passed."
