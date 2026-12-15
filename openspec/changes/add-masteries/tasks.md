## 1. Library

- [ ] 1.1 Schema + `loadMasteries()` in packages/substrate; test that every goal id exists
- [ ] 1.2 `based_on` + coverage file schema and test (every preset names a standard; listed topics exist)
- [ ] 1.3 Write the first masteries: Foundations, Investing professional, Electrical, AI builder, History, Well-rounded

## 2. Learner state and rules

- [ ] 2.1 `masteries`, `own_goals`, `own_masteries` in state (old files load with empty lists)
- [ ] 2.2 Mastery progress, next-goal suggestion, breadth reminder rule, with tests
- [ ] 2.3 Target level per mastery (default from library, learner can change); progress, reminder and suggestions skip topics above it
- [ ] 2.4 Rename the per-topic "mastery" label in the UI so the word means only the new level
- [ ] 2.5 Own goals: create, list, delete; path via `buildPath`

## 3. Web

- [ ] 3.1 Masteries screen (More > Masteries): choose, order, progress, next goal
- [ ] 3.2 Today: next goals on Goal complete; breadth reminder from masteries
- [ ] 3.3 Topics: pick topics, Make a goal; goal picker shows Your goals
- [ ] 3.4 Masteries: Make a mastery (pick goals, name, order); edit and delete own ones
- [ ] 3.5 Knowledge: profile picker under a "Map view" label
- [ ] 3.6 Phone layout: 390px, touch, no sideways scroll, 44px targets

- [ ] 3.7 Masteries screen: "Based on" line with share of sections covered and links

## 4. Guide and close

- [ ] 4.1 New guide page masteries.md (screens: masteries); update getting-started and finding-topics
- [ ] 4.2 Map each preset to its standard (open and cite each outline; list gaps as planned topics)
- [ ] 4.3 scripts/check.sh passes
- [ ] 4.4 Archive this change (openspec archive add-masteries -y) in the same PR, just before merge
