#!/usr/bin/env bash
# PR preview environments on Railway. Create one only when the repo owner asks for it. Each PR gets its own Railway environment "pr-<N>",
# copied from production (same variables, so the same admin password), with its own URL
# https://learning-fleet-pr-<N>.up.railway.app and NO production volume: preview data is
# thrown away on each deploy and when the preview is removed.
#
#   scripts/preview.sh up <PR>     create the preview if needed, then deploy the PR's latest commit
#   scripts/preview.sh down <PR>   delete the preview environment
#   scripts/preview.sh list        list preview environments, their age and when they expire
#   scripts/preview.sh prune       delete previews with no deploy for PREVIEW_TTL_HOURS (default 24)
#                                  add --dry-run to only show what it would delete
#
# Time limit: a preview is deleted once its last deploy is older than PREVIEW_TTL_HOURS.
# `up` prunes old previews of other PRs first, and .github/workflows/preview-prune.yml runs
# `prune` every hour (GitHub repo variable PREVIEW_TTL_HOURS changes the limit there).
#
# Needs: curl, python3, and a Railway account or workspace token in RAILWAY_API_TOKEN
# (Railway > Account Settings > Tokens). To find the PR's commit it uses `gh` if present,
# else the public GitHub API. Override ids with RAILWAY_PROJECT_ID / RAILWAY_SOURCE_ENV_ID /
# RAILWAY_SERVICE_ID.
set -euo pipefail

PROJECT_ID="${RAILWAY_PROJECT_ID:-c4af47fc-80bf-427a-b190-915e6f3613a2}"
SOURCE_ENV_ID="${RAILWAY_SOURCE_ENV_ID:-47b8098f-dc97-4634-913c-0278a77e674a}" # production
SERVICE_ID="${RAILWAY_SERVICE_ID:-5f5706e7-ebb9-41ff-bdf9-35e802db66cb}"     # learning-fleet
REPO="${GITHUB_REPO:-Wyntuition/learning-fleet}"
API=https://backboard.railway.com/graphql/v2

cmd="${1:-help}"
pr="${2:-}"
TTL_HOURS="${PREVIEW_TTL_HOURS:-24}"

# gql QUERY [VARS_JSON] -> prints the JSON "data", exits on GraphQL errors.
gql() {
  local body
  body=$(python3 -c 'import json,sys; print(json.dumps({"query": sys.argv[1], "variables": json.loads(sys.argv[2])}))' "$1" "${2:-{\}}")
  local auth=()
  [[ -n "${RAILWAY_API_TOKEN:-}" ]] && auth=(-H "Authorization: Bearer $RAILWAY_API_TOKEN")
  curl -sS "$API" -H 'Content-Type: application/json' "${auth[@]}" -d "$body" | python3 -c '
import json, sys
r = json.load(sys.stdin)
if r.get("errors"):
    sys.exit("Railway API error: " + "; ".join(e.get("message", "?") for e in r["errors"]))
print(json.dumps(r["data"]))'
}

jq_py() { python3 -c "import json,sys; d=json.load(sys.stdin); $1"; }

env_id_for() {
  gql 'query($p:String!){ project(id:$p){ environments{ edges{ node{ id name } } } } }' "{\"p\":\"$PROJECT_ID\"}" \
    | jq_py "print(next((e['node']['id'] for e in d['project']['environments']['edges'] if e['node']['name']=='$1'), ''))"
}

pr_head_sha() {
  if command -v gh >/dev/null; then
    gh api "repos/$REPO/pulls/$1" --jq .head.sha
  else
    curl -fsS "https://api.github.com/repos/$REPO/pulls/$1" | jq_py "print(d['head']['sha'])"
  fi
}

# prune [--dry-run] [--quiet]: delete pr-* environments whose last deploy (or creation) is older than TTL_HOURS.
# With "list" as $1 it only prints each preview, its age and expiry.
prune() {
  local mode="${1:-}"
  local envs
  envs=$(gql 'query($p:String!){ project(id:$p){ environments{ edges{ node{ id name createdAt deployments(first:1){ edges{ node{ createdAt } } } } } } } }' "{\"p\":\"$PROJECT_ID\"}")
  printf '%s' "$envs" | python3 -c '
import json, sys, datetime as dt
ttl, mode = float(sys.argv[1]), sys.argv[2]
now = dt.datetime.now(dt.timezone.utc)
ts = lambda s: dt.datetime.fromisoformat(s.replace("Z", "+00:00"))
for e in json.load(sys.stdin)["project"]["environments"]["edges"]:
    n = e["node"]
    if not n["name"].startswith("pr-"):
        continue
    last = ts(n["createdAt"])
    for d in n["deployments"]["edges"]:
        last = max(last, ts(d["node"]["createdAt"]))
    age = (now - last).total_seconds() / 3600
    if mode == "list":
        name = n["name"]
        print(f"{name}  last deploy {age:.1f} h ago, expires in {max(ttl - age, 0):.1f} h")
    elif age > ttl:
        print(n["id"], n["name"], f"{age:.0f}")
' "$TTL_HOURS" "$mode" | while read -r id name age; do
    [[ "$mode" == list ]] && { echo "$id $name $age"; continue; }
    if [[ "$mode" == --dry-run ]]; then
      echo "Would delete $name (no deploy for ${age} h, limit ${TTL_HOURS} h)."
    else
      gql 'mutation($id:String!){ environmentDelete(id:$id) }' "{\"id\":\"$id\"}" >/dev/null
      echo "Deleted $name (no deploy for ${age} h, limit ${TTL_HOURS} h)."
    fi
  done
}

need_pr() { [[ "$pr" =~ ^[0-9]+$ ]] || { echo "Usage: scripts/preview.sh $cmd <PR number>" >&2; exit 2; }; }

case "$cmd" in
  up)
    need_pr
    name="pr-$pr"
    prune || echo "Could not prune old previews; going on."
    sha=$(pr_head_sha "$pr")
    env_id=$(env_id_for "$name")
    if [[ -z "$env_id" ]]; then
      echo "Creating Railway environment $name (copy of production, no volume)..."
      env_id=$(gql 'mutation($i:EnvironmentCreateInput!){ environmentCreate(input:$i){ id } }' \
        "{\"i\":{\"projectId\":\"$PROJECT_ID\",\"name\":\"$name\",\"sourceEnvironmentId\":\"$SOURCE_ENV_ID\",\"ephemeral\":true,\"skipInitialDeploys\":true}}" \
        | jq_py "print(d['environmentCreate']['id'])")
      sleep 5
    fi
    echo "Deploying PR $pr (commit ${sha:0:7}) to $name..."
    gql 'mutation($e:String!,$s:String!,$c:String!){ serviceInstanceDeployV2(environmentId:$e, serviceId:$s, commitSha:$c) }' \
      "{\"e\":\"$env_id\",\"s\":\"$SERVICE_ID\",\"c\":\"$sha\"}" >/dev/null
    domain=$(gql 'query($e:String!,$s:String!){ serviceInstance(environmentId:$e, serviceId:$s){ domains{ serviceDomains{ domain } } } }' \
      "{\"e\":\"$env_id\",\"s\":\"$SERVICE_ID\"}" | jq_py "sd=d['serviceInstance']['domains']['serviceDomains']; print(sd[0]['domain'] if sd else '')")
    if [[ -z "$domain" ]]; then
      domain=$(gql 'mutation($i:ServiceDomainCreateInput!){ serviceDomainCreate(input:$i){ domain } }' \
        "{\"i\":{\"environmentId\":\"$env_id\",\"serviceId\":\"$SERVICE_ID\"}}" | jq_py "print(d['serviceDomainCreate']['domain'])")
    fi
    echo "Deploy started. In about 2 minutes open: https://$domain"
    echo "It is deleted on its own after ${TTL_HOURS} h with no new deploy."
    echo "Sign in as admin with the production LEARNING_FLEET_PASSWORD. Google sign-in does not work on previews."
    ;;
  down)
    need_pr
    env_id=$(env_id_for "pr-$pr")
    [[ -z "$env_id" ]] && { echo "No preview for PR $pr."; exit 0; }
    gql 'mutation($id:String!){ environmentDelete(id:$id) }' "{\"id\":\"$env_id\"}" >/dev/null
    echo "Deleted preview pr-$pr."
    ;;
  list)
    prune list
    ;;
  prune)
    prune "${2:-}"
    ;;
  *)
    sed -n '2,21p' "$0" | sed 's/^# \{0,1\}//'
    ;;
esac
