## Manual walk (phone, 390px)

1. More > Manage topics. Every shelf shows "N of N topics on".
2. Turn AI Engineering off. It shows "Shelf off"; its topic switches are grey and cannot be changed.
3. Today: with goal "Ship a production agent", the card says the rest of the goal is turned off, with a Manage topics button.
4. All topics: no AI Engineering section; the top card says how many topics are off.
5. Turn the shelf on, open "Choose topics", turn off Agentic Harness Engineering. Path lists it with an "off" label; Today shows the next topic that is on.
6. Reload. The choices are still there.

## Acceptance cases

- Old `state.yaml` without the new keys loads with nothing off.
- `POST /api/topics/on` with an unknown id returns 400.
- Due cards from an off topic are not counted on Today.
