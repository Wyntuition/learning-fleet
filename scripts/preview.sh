#!/usr/bin/env bash
# PR preview environments on Railway. Create one only when the repo owner asks for it. Each PR gets its own Railway environment "pr-<N>",
# copied from production (same variables, so the same admin password), with its own URL
# https://learning-fleet-pr-<N>.up.railway.app and NO production volume: preview data is
# thrown away on each deploy and when the preview is removed.
#
#   scripts/preview.sh up <PR>     create the preview if needed, then deploy the PR's latest commit
#   scripts/preview.sh down <PR>   delete the preview environment
#   scripts/preview.sh list        list preview environments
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

need_pr() { [[ "$pr" =~ ^[0-9]+$ ]] || { echo "Usage: scripts/preview.sh $cmd <PR number>" >&2; exit 2; }; }

case "$cmd" in
  up)
    need_pr
    name="pr-$pr"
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
    gql 'query($p:String!){ project(id:$p){ environments{ edges{ node{ name } } } } }' "{\"p\":\"$PROJECT_ID\"}" \
      | jq_py "[print(e['node']['name']) for e in d['project']['environments']['edges'] if e['node']['name'].startswith('pr-')]"
    ;;
  *)
    sed -n '2,14p' "$0" | sed 's/^# \{0,1\}//'
    ;;
esac
