# Design: add the History of Britain shelf

## A shelf, not a topic

A topic is one primer: 250 to 650 lines and 15 to 25 key ideas. Five thousand years of one country is about 250 key ideas at a useful depth. So the history of Britain is a shelf of 12 topics. One of them is a survey, so a learner who wants only the outline can read one primer and stop.

## Topics

Node id is `british-history.<slug>`. Each period topic requires the one before it, so the reading path is in time order.

| Tier | Topic (node slug) | Years | Level |
|---|---|---|---|
| 1 Prehistoric and Roman | Britain in 5,000 Years (`the-whole-story`) | 4000 BCE to 2026 | intro |
| 1 | Stonehenge and the Bronze Age (`stone-and-bronze-age`) | 4000 to 800 BCE | intermediate |
| 1 | Iron Age and Roman Britain (`iron-age-and-roman`) | 800 BCE to 410 CE | intermediate |
| 2 Medieval | Anglo-Saxons, Vikings and Kingdoms (`anglo-saxons-and-vikings`) | 410 to 1066 | intermediate |
| 2 | Normans, Magna Carta and Medieval Kingdoms (`normans-and-magna-carta`) | 1066 to about 1300 | intermediate |
| 2 | Plague, War and Revolt (`plague-war-and-revolt`) | about 1300 to 1485 | intermediate |
| 3 Early Modern | The Tudors and the Reformation (`tudors-and-reformation`) | 1485 to 1603 | intermediate |
| 3 | Stuarts, Civil Wars and Union (`stuarts-and-civil-wars`) | 1603 to 1714 | intermediate |
| 3 | Georgian Britain: Empire and Industry (`georgian-empire-and-industry`) | 1714 to 1837 | intermediate |
| 4 Modern | Victorian Britain (`victorian-britain`) | 1837 to 1901 | intermediate |
| 4 | Britain in the World Wars (`britain-in-the-world-wars`) | 1901 to 1945 | intermediate |
| 4 | Britain since 1945 (`britain-since-1945`) | 1945 to today | intermediate |

Sources for outlines: Morgan (ed.), *Oxford Illustrated History of Britain*; Schama, *A History of Britain*; Davies, *The Isles*; the *Penguin History of Britain* volumes for each period; the *New Oxford History of England* and *New History of Scotland* series; Bradley, *The Prehistory of Britain and Ireland*; and the ancient DNA papers (Brace 2019, Olalde 2018, Patterson 2022).

## Rules for the content

- England, Scotland and Wales each get their own story; England does not stand for Britain.
- Ireland comes in where its history joins Britain's.
- Empire and slavery are told from both sides, with numbers from named sources.
- The survey and *Britain since 1945* go up to the current year. Their last bite says to update it at each review (the owner's rule for modern history).
- Contested claims (for example, where Celtic languages came from, or how far the Anglo-Saxons replaced the Britons) are taught as debates, and quizzes do not test them as facts.

## Test: how the system took in a large body of history

What worked:

- The shelf model (discipline, tiers, nodes, planned nodes) fit without code changes.
- Prerequisites give a time-ordered path.
- Outlines and `learn coverage` caught every gap in the first drafts (two section bites with no card).
- The map test made sure every new node is on the knowledge map.

What did not fit well (possible later changes, not in this PR):

1. **No dates on nodes.** Topics have tiers but no start and end years. The app cannot show a timeline, or line up British and world history side by side. A `period: {from, to}` field on nodes would allow this.
2. **No "survey" relation.** *Britain in 5,000 Years* covers what the 11 period topics cover in depth. The schema has only `prerequisites` and `related`, so the link between the survey and the periods is weak.
3. **Map placement.** The map has no level for regions or countries. All 12 topics go into one map discipline (History and archaeology), next to world-level topics.
4. **Time-sensitive bites.** Nothing marks a bite that goes out of date (for example "The United Kingdom in 2026"). A `refresh` marker could make `learn check` warn when it is old.
5. **Overlap.** Some facts (Magna Carta, the Black Death) are in both the World History and British primers. Cards can repeat across shelves. There is no check for duplicate cards.
6. **Citations.** `learn check --citations` cannot reach Crossref from a cloud session, so the citations were not checked by machine.

## Batches

1. This PR: plan, shelf, 12 nodes, *Britain in 5,000 Years*, *Stonehenge and the Bronze Age*.
2. Iron Age and Roman; Anglo-Saxons and Vikings; Normans and Magna Carta.
3. Plague, War and Revolt; Tudors; Stuarts.
4. Georgian; Victorian; World Wars.
5. Britain since 1945; goal file.
