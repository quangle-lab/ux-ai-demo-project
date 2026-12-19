---
name: risk-scoring
description: Step 3 of the assumption logger. Proposes an Importance score for each assumption in the map, places it on the template's priority grid with its Evidence score, proposes how to test it, and drafts the To test table. The builder picks the top assumptions to research. Use when the builder says "score the assumptions", "what are our riskiest assumptions" or "make the priority grid".
---

# Risk scoring

Decide which assumptions to test first. Importance is the builder's judgment: this skill proposes scores and reasons, and the builder decides.

## Rules

- Follow `CLAUDE.md` and `010_setup/data-rules.md`.
- Evidence comes only from `evidence-matching`. Don't re-judge it here.
- Interview prompts ask about real past events ("On your last trip…"), never opinions or hypotheticals. Questions are open: no yes/no, no "A, B or C".
- Picking which assumptions to research is the builder's call. Offer options with reasons; don't choose silently.

## Inputs

The assumption map. If Evidence is empty for any row, stop and suggest running `evidence-matching` first.

## Steps

### 3.1 Propose Importance (builder validates ✅)

For each row, propose **Importance**, if the assumption is wrong:

| Importance | Meaning |
|---|---|
| 5 | The idea fails |
| 4 | A main part of the solution changes |
| 3 | One design choice changes |

### 3.2 Place on the priority grid

| Importance \ Evidence | Little evidence (1-2) | Some evidence (3) | Has evidence (4-5) |
|---|---|---|---|
| **High importance (4-5)** | Test first | Confirm with more people | Keep/monitor |
| **Lower importance (3 or less)** | Later | Later | Ignore |

Sort "Test first" by Importance, then by weakest Evidence. A row marked **Contradicted** is already known to be wrong: list it as **Revise** above the grid instead.

### 3.3 Propose How to test (builder validates ✅)

For each row, propose one or two methods:

- **Interview:** about the last real trip, not opinions. Can include reviewing a chat or sheet the participant agrees to show.
- **Survey:** to see how common something is, once interviews show what to ask.
- **Competitor analysis:** trying an app hands-on, beyond the published pages.
- **Concept test:** showing a rough idea and watching how people react.
- **Usability test:** watching people use a prototype to do a task.

User and Problem rows mostly need interviews. Solution rows mostly need concept or usability tests.

### 3.4 Draft To test (builder validates ✅)

For the top of "Test first", draft rows for the To test table:

| Order | Assumption | How to test | Pass criteria (proposed) |
|---|---|---|---|

Pass criteria are proposals. The builder agrees them before testing, and they don't change after the result is known.

### 3.5 Builder picks the top assumptions

Show the grid and ask the builder which assumptions to research. Record their pick, dated, under "Chosen top 3" in the map. Then offer to write one research question for each in `020_discover/research-questions.md`:

- open, not naming a solution, ordered along the trip (before, during, after)
- with the builder's reason for choosing it, what it means if it holds or fails, and the decisions it informs
- with open sub-questions about real past events

### 3.6 Keep the limits current

Update "What this cannot tell us" in the map: the scores are judgment, desk research is capped at 3, and what's missing.

## Gate C: hand-off

Show the Revise list, the priority grid with counts per cell, and the To test draft. Write to the map only after the builder's OK.
