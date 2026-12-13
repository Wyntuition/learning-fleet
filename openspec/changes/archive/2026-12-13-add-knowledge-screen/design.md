# Design: show the knowledge map in the app

## Decisions

### One view model, built in the learner package

`knowledgeView(state, map, profiles, nodes, profileId)` returns domains > disciplines > topics, each topic with level, foundation, selected, and (if written) primer path, status and mastery. The web server only serves it. The same function can feed the CLI later. It is unit-tested without the server.

### Selected topics first, whole map on request

By default each domain lists only the topics the profile selects. A switch shows the other topics too, faded. A domain is a `<details>` block with a progress bar, so 11 domains fit on a phone screen when closed.

### "Learn a little next"

From the selected, written, unread topics: foundations first, then by level, then topics whose node prerequisites are all read, then map order. Five at most. Planned topics never appear here, because there is nothing to read yet; their count is shown instead.

### Profile saved per learner

`map_profile` is an optional string in `learners/<id>/state.yaml`. Missing or unknown means `foundations`. Old state files load as before.

### Where data is stored

The map and profiles are in git (`library/map/`) and reset to `main` on deploy. The chosen profile is in `learners/<id>/state.yaml` on the volume and survives deploys.

## Risks / Trade-offs

- **"Read" is the progress measure,** not mastery, so it moves when the learner marks a topic read. Mastery colours show how well it stuck.
- **Two maps:** the old `/map` page is the prerequisite graph of written topics; this screen is the map of all knowledge. The nav labels say which is which ("Knowledge" and "Topic graph").
