# Chia tiền nhóm đi chơi

*Splitting money on group trips.* A 6-week UX + AI course project: help a group record shared expenses as they happen, split them fairly and settle up quickly, while keeping each person's spending private.

**Easiest way to read it:** the [project site](https://quangle-lab.github.io/ux-ai-demo-project/) shows these same files as pages, and marks the phases that haven't started.

## The problem

On a group trip, different people pay for food, transport, rooms and tickets, but rarely write it down. Working out who owes whom at the end takes time and can cause disagreements.

This is the starting point given by the course brief, to be checked through interviews.

## Who it's for

People who travel as a group and share the costs. The course material points to two roles:

- **The bookkeeper** works out the money. They want to split a shared meal by what each person ordered, then see who owes whom and settle in one round of transfers.
- **The other members** take part in the trip and share its costs. Their specific needs are still to be determined.

Anyone in the group may want to log a payment in seconds, such as a midnight taxi, or see their own share without exposing anyone's private spending.

**Which kind of group comes first is still to be determined.** The course context suggests they differ:

| Group | Starting assumption |
|---|---|
| Friends | Close friends may let small amounts slide |
| Colleagues | Usually want things clear |
| Family | One person may pay for everyone and not want to keep count |

These descriptions come from the course brief and context, not from interviews.

## Start here

| To understand… | Read |
|---|---|
| The product thinking: users, main job, scope, what is still undecided | [Product draft](010_setup/product-draft.md) |
| The full problem, scenarios and 6-week plan (in Vietnamese) | [Project brief](000_project-brief/brief.md) |
| The domain, hard cases and open research questions (in Vietnamese) | [Project context](000_project-brief/context.md) |
| How participant data is protected | [Data rules](010_setup/data-rules.md) |

## What each phase produces

Each phase has its own folder and builds on the one before. A file with only a title hasn't been written yet.

| Week | Folder | Main outputs |
|---|---|---|
| – | `000_project-brief/` | Given by the course, not edited |
| 1 · Set up | `010_setup/` | [Product draft](010_setup/product-draft.md), [data rules](010_setup/data-rules.md) |
| 2 · Discover the problem | `020_discover/` | [Research questions](020_discover/research-questions.md), interview notes, [insights](020_discover/insights.md) |
| 3 · Research you can trust | `030_research/` | [Persona](030_research/persona.md), [journey map](030_research/journey-map.md), [opportunities](030_research/opportunities.md), [problem brief](030_research/problem-brief.md) |
| 4 · Explore ideas | `040_ideate/` | [Solutions](040_ideate/solutions.md), concept sketches, [user flow](040_ideate/user-flow.md) |
| 5 · AI prototyping | `050_prototype/` | Browser prototype in `app/`, [design system](050_prototype/design-system.md) |
| 6 · Test with real users | `060_test/` | [Test plan](060_test/test-plan.md), session notes, [fixes](060_test/fixes.md), handoff package in `handoff/` |

The project is done when every phase is filled in, the prototype has been fixed after testing with real users, and the handoff package is ready.

## How to read the evidence

- **Findings cite a source.** `P01`, `P02`… are interview participants; `T01`, `T02`… are test sessions. Each has its own notes file, such as `P01_notes.md`.
- **No source means assumption.** Claims in the project context are hypotheses, not findings.
- **Open choices are marked "To determine".** The target group (friends, colleagues or family) and the form of the solution (app, feature, process…) are for the builder to choose and justify.
- **Participants stay anonymous.** Raw recordings and personal data are kept out of the repo.

## Working in this repo

AI agents follow [CLAUDE.md](CLAUDE.md). Project skills and agents live in `.claude/`, shared images in `assets/`. Folder numbers go up in tens to leave room for extras (e.g. `025_competitors/`).
