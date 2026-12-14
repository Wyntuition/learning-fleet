# Fact check: The Modern World

File: `library/history/modern-world.md` (with `modern-world.cards.yaml`)
Checked: 2026-12-14, by agent:claude-modern-world, scope facts. Recorded with `learn verify`.
Status stays `review` until wyn signs off in the app's Sign off view.

## What was checked

Every date, number and name in sections I–VIII, the timeline, the life expectancy chart, the 9 Check Your Understanding answers, all 24 cards and the Key References.

Sources: OpenStax *World History, Volume 2* (2022); Our World in Data (life expectancy, child mortality, extreme poverty); World Bank *Poverty and Inequality Update, Fall 2025*; WMO press release of 14 January 2026; WHO COVID-19 dashboard; US Census Bureau, World Population Day 2026; news reports for 2026 (Ukraine talks, Gaza ceasefire, Iran war, Artemis II).

## Fixes made

| # | Location | Was | Now | Why |
|---|---|---|---|---|
| 1 | I. A new kind of world | "about four in ten children died before adulthood" | "almost half of all children died before the age of 15" | Our World in Data: about half of children died before 15 in the past. |
| 2 | V. Health and wealth (and card `health`) | Extreme poverty under "about two dollars a day", 38% (1990) to 9% (2019), World Bank 2022 | Under "about three dollars a day", about 2.3 billion (more than 4 in 10) in 1990 to about 830 million (about 1 in 10) in 2025, World Bank 2025 | The World Bank raised the line to $3.00 (2021 prices) in June 2025; old numbers used the retired $2.15 line. |
| 3 | Glossary, Extreme poverty | "less than about two dollars a day" | "less than about three dollars a day (the World Bank line since 2025)" | Same as 2. |

Already fixed in this PR before the check: temperature (now WMO 2025: 1.44 °C; was "over 1.1 °C"), population (8.2 billion in 2026), and events after 2020.

## Confirmed correct (sample)

Watt's engine (1770s), railways (1830s), Italy 1861, Germany 1871, slave trade ban 1807 and slavery 1833 (Britain), 1865 (US), 1888 (Brazil), Berlin Conference 1884–1885, WWI deaths 15–20 million, WWII 70–85 million, 6 million Jews murdered, UN 51 to 193 members, smallpox 1980, life expectancy chart (29/32/46/67/73), 2.5 billion (1950) and 8 billion (2022) people, CO2 280 to over 420 ppm, COVID-19 over 7 million reported deaths, 7 October 2023 attack about 1,200 killed, Gaza ceasefire October 2025, Iran war 2026, Artemis II April 2026 (first crew to the Moon since Apollo 17 in 1972), 2023–2025 the three warmest years.

## Check by hand

- **2026 events are still moving.** The Ukraine war, the Gaza ceasefire and the Iran war could change soon. The text says only what was true in December 2026. Refresh "The world since 2020" at each review.
- **US Census 8.2 billion vs UN 8.3 billion.** Sources differ slightly for 2026; the primer cites the Census figure.
- **Citations not machine-checked.** `learn check --citations` cannot run from cloud sessions (Crossref is blocked).
