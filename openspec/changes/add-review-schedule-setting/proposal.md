# Proposal: choose your review schedule

## Why

The owner wants a review plan with a clear end: review a thing 5 days after you learn it, again 2 weeks after that, and then it is done. Today the app only has growing gaps (like Anki and SuperMemo), which never end. The owner asked for it to be configurable: growing gaps stay the default, and the fixed plan is a choice, with gaps the learner can set.

## Who it is for

The owner and invited learners. Each learner chooses their own schedule.

## What Changes

- **Review schedule screen** (More > Review schedule; a line on Today links to it): Growing gaps (default) or Fixed plan, with a gap editor (one number field per review, add/remove, preset) and example dates.
- **Fixed plan:** a list of gaps in days (preset 5, 14). Review after each gap in turn; pass the last review and the topic or card is done, with no more reviews. A miss starts the plan again. A partial topic score repeats the same review after the first gap.
- Applies to **topics** (self-check reviews) and **flash cards**.
- Stored per learner as `review_plan` in `learners/<id>/state.yaml`; topics and cards get `review_step` and `done`.
- API: `POST /api/review-plan`; `GET /api/overview` returns `review_plan`.
- Quiz results say "Review 2 of 2 is next" or "Done" on the fixed plan; card and reader texts name the first gap instead of "tomorrow".
- Switching back to growing gaps brings done items back.
- CLI: `learn review-plan [growing | fixed 5,14]`.

## Out of scope

- Different schedules for topics and cards.
- Fitting gaps to the learner's data (FSRS).

## Capabilities

### New Capabilities

- `review-schedule`: the learner's choice of growing gaps or a fixed review plan, for topics and cards.
