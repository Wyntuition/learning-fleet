#!/usr/bin/env bash
# Deploy or run the Learning Fleet web app without CI.
#
#   scripts/deploy.sh setup    one time: link this folder to a Railway project, add the volume, set the password
#   scripts/deploy.sh up       check, then upload this folder to Railway and deploy it (same build as CI)
#   scripts/deploy.sh logs     follow the Railway deploy logs
#   scripts/deploy.sh open     open the deployed app
#   scripts/deploy.sh docker   build the production image and run it on http://localhost:8788
#
# Options: --skip-checks (up) skips typecheck and tests. --service NAME picks the Railway service (default: learning-fleet).
set -euo pipefail

cd "$(dirname "$0")/.."
cmd="${1:-help}"; shift || true
SERVICE="${RAILWAY_SERVICE:-learning-fleet}"
SKIP_CHECKS=0
while [[ $# -gt 0 ]]; do
  case "$1" in
    --skip-checks) SKIP_CHECKS=1 ;;
    --service) SERVICE="$2"; shift ;;
    *) echo "Unknown option: $1" >&2; exit 2 ;;
  esac
  shift
done

need_railway() {
  if ! command -v railway >/dev/null; then
    echo "The Railway CLI is not installed. Install it with: npm i -g @railway/cli  (or: brew install railway)" >&2
    exit 1
  fi
  railway whoami >/dev/null 2>&1 || { echo "Not signed in. Run: railway login" >&2; exit 1; }
}

checks() {
  [[ $SKIP_CHECKS == 1 ]] && { echo "Skipping checks."; return; }
  echo "Running typecheck and tests (use --skip-checks to skip)..."
  bun install --frozen-lockfile >/dev/null
  bun run typecheck
  bun test
}

case "$cmd" in
  setup)
    need_railway
    if ! railway status >/dev/null 2>&1; then
      echo "Pick or create the Railway project for this folder:"
      railway link || railway init
    fi
    railway status
    echo
    echo "Creating service '$SERVICE' if it does not exist..."
    railway add --service "$SERVICE" 2>/dev/null || true
    railway service "$SERVICE"
    echo "Adding a volume at /app/learners for your progress..."
    railway volume --service "$SERVICE" add --mount-path /app/learners 2>/dev/null \
      || echo "  Volume not added. It may already exist: check the service's Volumes tab."
    if [[ -z "${LEARNING_FLEET_PASSWORD:-}" ]]; then
      read -r -s -p "Password for the app (12+ characters): " LEARNING_FLEET_PASSWORD; echo
    fi
    if [[ ${#LEARNING_FLEET_PASSWORD} -lt 12 ]]; then echo "Password must be at least 12 characters." >&2; exit 1; fi
    # Sent on stdin, so the password is not in your shell history or the process list.
    printf '%s' "$LEARNING_FLEET_PASSWORD" | railway variable set --service "$SERVICE" --stdin LEARNING_FLEET_PASSWORD >/dev/null
    echo "Password set. Generate a public URL in the service's Settings > Networking, or run: railway domain"
    echo "Next: scripts/deploy.sh up"
    ;;
  up)
    need_railway
    checks
    echo "Uploading and deploying to Railway service '$SERVICE'..."
    railway up --service "$SERVICE" --detach
    echo "Deploy started. Follow it with: scripts/deploy.sh logs"
    ;;
  logs)
    need_railway
    railway logs --service "$SERVICE"
    ;;
  open)
    need_railway
    railway open
    ;;
  docker)
    command -v docker >/dev/null || { echo "Docker is not installed." >&2; exit 1; }
    PASS="${LEARNING_FLEET_PASSWORD:-local-docker-pass}"
    docker build -t learning-fleet .
    mkdir -p learners
    echo "Open http://localhost:8788 and sign in with: $PASS"
    docker run --rm -it -p 8788:8788 -e "LEARNING_FLEET_PASSWORD=$PASS" -v "$PWD/learners:/app/learners" learning-fleet
    ;;
  *)
    sed -n '2,10p' "$0" | sed 's/^# \{0,1\}//'
    ;;
esac
