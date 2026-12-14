#!/usr/bin/env bash
# Deploy or run the Learning Fleet web app without CI.
#
#   scripts/deploy.sh install  install what deploys need (Bun, the Railway CLI, packages) and sign in to Railway
#   scripts/deploy.sh setup    one time: install, link this folder to a Railway project, add the volume, set the password
#   scripts/deploy.sh up       run scripts/check.sh, then upload this folder to Railway and deploy it (same build as CI)
#   scripts/deploy.sh logs     follow the Railway deploy logs
#   scripts/deploy.sh open     open the deployed app
#   scripts/deploy.sh docker   build the production image and run it on http://localhost:8788
#
# Options: --skip-checks (up) skips scripts/check.sh (typecheck, tests, user guide). --service NAME picks the Railway service (default: learning-fleet).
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

confirm() {
  local reply
  read -r -p "$1 [Y/n] " reply
  [[ -z "$reply" || "$reply" =~ ^[Yy] ]]
}

ensure_bun() {
  command -v bun >/dev/null && return
  [[ -x "$HOME/.bun/bin/bun" ]] && { export PATH="$HOME/.bun/bin:$PATH"; return; }
  confirm "Bun is not installed. Install it now (official installer from bun.sh)?" \
    || { echo "Install Bun from https://bun.sh, then run this again." >&2; exit 1; }
  curl -fsSL https://bun.sh/install | bash
  export PATH="$HOME/.bun/bin:$PATH"
}

ensure_railway_cli() {
  command -v railway >/dev/null && return
  echo "Installing the Railway CLI..."
  if command -v brew >/dev/null; then brew install railway
  elif command -v npm >/dev/null; then npm install -g @railway/cli
  else
    ensure_bun
    bun add -g @railway/cli
    export PATH="$HOME/.bun/bin:$PATH"
  fi
  command -v railway >/dev/null || { echo "The Railway CLI did not install. See https://docs.railway.com/guides/cli" >&2; exit 1; }
}

ensure_login() {
  railway whoami >/dev/null 2>&1 && return
  echo "Sign in to Railway (a browser window opens; use --browserless on a machine without one)..."
  railway login
}

install_all() {
  ensure_bun
  ensure_railway_cli
  echo "Installing packages..."
  bun install --frozen-lockfile
  ensure_login
  echo "Tools ready: bun $(bun --version), $(railway --version), signed in as $(railway whoami 2>/dev/null)"
}

need_railway() {
  ensure_railway_cli
  ensure_login
}

checks() {
  [[ $SKIP_CHECKS == 1 ]] && { echo "Skipping checks."; return; }
  echo "Running scripts/check.sh: typecheck, tests, user guide (use --skip-checks to skip)..."
  ensure_bun
  bun install --frozen-lockfile >/dev/null
  scripts/check.sh
}

case "$cmd" in
  install)
    install_all
    ;;
  setup)
    install_all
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
    sed -n '2,11p' "$0" | sed 's/^# \{0,1\}//'
    ;;
esac
