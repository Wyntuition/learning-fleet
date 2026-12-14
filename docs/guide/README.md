# User guide: how to write and keep it current

The pages in this folder are the **user guide**. The app shows them under **More > Help**, and the **?** button at the top of each screen opens its page. They are for learners, not for developers.

## The rule

A PR that changes what a learner sees or does must update the guide page that explains it, in the same PR.

`scripts/check.sh` enforces this (CI runs it on every PR, `scripts/deploy.sh up` runs it before a deploy, and agents run it before they say work is done). It fails when:

1. A screen in the app's router (`route()` in `packages/web/src/app.html`) is not in the `screens` list of a guide page.
2. A guide page lists a screen that does not exist, or links to anything but another guide page (the app can open only guide pages from Help).
3. The PR changes `packages/web/src/app.html`, `packages/web/src/public/` or `packages/cli/src/`, but no file in `docs/guide/`.
   If learners cannot see the change (a refactor, a fix with no visible effect), add the PR label **no-guide**. Locally: `scripts/check.sh --no-guide`.

## A page

```markdown
---
title: Review schedule
summary: Choose growing gaps or a fixed plan for your reviews.
order: 4
screens: [schedule]
---

Short intro: what this is for.

## How to …
```

- `title`: the page name in the Help list.
- `summary`: one line under the title in the Help list.
- `order`: position in the Help list (lower comes first).
- `screens`: the app screen ids this page explains, the part of the URL after `#` and before `=` (for `#quiz=x`, the id is `quiz`). Use `[]` for a page with no screen.

## How to write it

- Write for a learner on a phone. Say what to tap and what happens. Name buttons and menus as the app shows them, in **bold**.
- Use short sentences and simple words (close to ASD-STE100: one idea per sentence, active voice, no jargon).
- Explain the rules that change what the learner gets (for example, when a review comes back), but not how the code does it. Developer details and evidence stay in `docs/learner/`; do not link there, because the app cannot open those files.
- If the feature has an OpenSpec change, its `summary.md` is a good first draft.
- Keep each page under about 600 words. Add a new page for a new feature with its own screen.
