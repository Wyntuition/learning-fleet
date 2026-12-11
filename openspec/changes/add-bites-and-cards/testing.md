# Testing: read in bites, keep what you read as cards

## Manual walk (about 10 minutes)

Start: `bun run web` with a copy of `learners/`. Use a phone-sized window (390px) and a desktop window.

1. Open **Atoms, Bonds, and Reactions**. On the phone, it opens in the bite reader at bite 1 ("I. Atoms").
2. Tap Next and swipe left a few times. The progress bar moves. After "Isotopes", its cards show: think, Show, Good.
3. Close the app, open the topic again. It resumes at the next unread bite.
4. Select a sentence in a bite, choose **Make a card**, save it.
5. Open **Cards**. Nothing is due today except cards you just added for tomorrow. Set the clock (or the test date) one day later: the cards from step 2 and step 4 are due.
6. Grade one card Again. It shows **Reread this bite**; the link opens that bite.
7. Read every bite of section I. The section shows as read in the progress bar and the session plan.
8. Edit a word in the "Isotopes" bite of a local copy. Reload Cards: its cards show **Updated** and are due.
9. Sign in as a second user. Their deck is empty and their counts are separate.

## Acceptance cases

| # | Case | Expect |
|---|---|---|
| A1 | Chemistry primer split | 25–45 bites; no bite over ~200 words except a whole table, list or code block |
| A2 | Bite with no cards | Next goes straight to the next bite |
| A3 | Card for an unread bite | Not in the deck |
| A4 | Good on a card with stability 3, last seen 3 days ago | Next due in about 7 days |
| A5 | Again | Due tomorrow, lapses +1, reread link |
| A6 | 50 new cards on one day | 20 shown the next day, the rest later |
| A7 | Authored card with an unknown bite | `bun run check` error |
| A8 | Old `state.yaml` with only `sections_read` | Loads; no card backlog until backfill |
| A9 | Bite reader and Cards at 390px | No sideways scroll; buttons at least 44px; swipe works |
| A10 | Second user | Separate deck and due count |
