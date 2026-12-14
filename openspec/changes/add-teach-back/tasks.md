# Tasks

- [x] Contract: `TeachbackSchema`, `TopicState.teachbacks` (default empty)
- [x] Learner: `teachPlan`, `partIdeas`, `recordTeachback`, `partStatus`, `suggestPart`, better reread bite
- [x] Learner: model grader (`gradeTeachback`, `graderAvailable`), with the official SDK and a JSON schema output
- [x] Tests: plan from outline and from sections, level filter, scoring, saving, part status, suggestion, model answer parsing, refusal and empty text
- [x] Server: `GET /api/teachback`, `POST /api/teachback/grade`, `POST /api/teachback`
- [x] Web: `#teach` screen (pick, write, rate, saved), links from topic menu, self-check results and end of bites
- [x] CLI: `learn teachback`
- [x] Content: 2 more apply questions in each of the 16 science primers
- [x] Docs: learning-science.md (teach-back built), deploy-railway.md (optional grader variables)
- [x] Check at 390 px with Playwright (self-graded and AI paths; AI path with a stubbed answer)
- [ ] Live model call with a real key (no key in the build environment)
- [ ] Archive this change after merge
