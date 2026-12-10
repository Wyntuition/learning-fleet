#!/usr/bin/env bash
# Manage the app's users (list, add, reset, remove). See scripts/README.md.
# On Railway: `railway ssh`, then run scripts/users.sh inside the container.
set -euo pipefail
cd "$(dirname "$0")/.."
exec bun run packages/web/src/users-cli.ts "$@"
