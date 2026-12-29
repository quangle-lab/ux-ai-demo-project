# Splitting money on group trips

*Chia tiền nhóm đi chơi.*

We're designing a simple way for a group of friends, colleagues or family to **write down shared costs as they happen, split them fairly, and settle up in one round of transfers**, without anyone having to share all of their own spending.

This is a 6-week UX + AI course project. The product isn't defined yet: who it serves first and what form it takes (an app, a feature inside an existing app, a simple process…) will be decided from interviews and user tests, not upfront.

**Easiest way to read it:** the [project site](https://quangle-lab.github.io/ux-ai-demo-project/) shows these same files as pages and marks the phases that haven't started.

## The problem

On a group trip, one or two people pay at the counter for meals, taxis, rooms and tickets, and the others pay them back later. Almost nobody writes it down. At the end of the trip, working out who paid what and who owes whom takes time, gets things wrong, and can spoil the mood.

This is the problem as the course brief states it. Interviews will check whether it holds, and for whom.

## What it should help people do

The brief describes four moments. These are the jobs the product must handle well:

| Moment | Who | What they want |
|---|---|---|
| Paying for a taxi at midnight | Anyone | Log it in a few seconds so it isn't forgotten |
| A shared meal where everyone ordered something different | The bookkeeper | Split by dish, so nobody pays for someone else's food |
| Back home after the trip | The bookkeeper | See who owes whom and settle in one round of transfers, not rounds of messages |
| Checking what they owe | Anyone | See their own share without the whole group seeing all their spending |

Whatever we build must be **simple, easy to use on the go, transparent about how money is split, quick to settle, and private** for each person.

## What guides our choices

Splitting costs should never cost a group its trip or its friendships, so we take the work off the organiser, include everyone, and keep things transparent, simple and fair by the group's own standards.

- [Product principles](010_setup/product-principles.md): what we choose to build and what we give up for it
- [Design principles](010_setup/design-principles.md): how those choices show up when someone uses the product

## Who it's for

People who travel as a group and share the costs. Two roles matter:

- **The bookkeeper** keeps track and works out who owes whom.
- **The other members** pay sometimes, pay back later and mostly want it to be painless. What they need is still to be found out.

Groups likely behave differently. These are starting assumptions from the course material, not findings:

| Group | Starting assumption |
|---|---|
| Friends | Close friends may let small amounts slide |
| Colleagues | Usually want everything clear |
| Family | One person may pay for everyone and not want to keep count |

## What's decided and what's open

| Decided by the brief | Still open, decided by the builder with evidence |
|---|---|
| The outcome: log costs as they happen, split transparently, settle fast | Which group to serve first: friends, colleagues or family |
| The four moments above | The form: app, feature, process or something else |
| The qualities it needs: simple, on the go, transparent, fast, private | Which tricky situations to solve (below) |
| | Whether it moves money or only tracks who owes whom |

Tricky situations the product may or may not handle:

- Splitting a bill by dish, plus service charge or tax
- Someone who joined late or left early and shouldn't pay for nights they missed
- One person making lots of small payments that are easy to forget
- Circular debts (A owes B, B owes C, C owes A) that could be cancelled out
- Rounding small leftover amounts
- Payments in foreign currency
- Keeping personal spending private
- Someone treating the group who doesn't want to be paid back

The latest thinking on all of this is in the [product draft](010_setup/product-draft.md).

## How we get there

Each week answers one question and builds on the week before. A file with only a title hasn't been written yet.

| Week | Question it answers | Main outputs |
|---|---|---|
| 1 · Set up | What do we think we're building, and how do we protect participants? | [Product draft](010_setup/product-draft.md), [product principles](010_setup/product-principles.md), [design principles](010_setup/design-principles.md), [data rules](010_setup/data-rules.md) |
| 2 · Discover | What really happens on group trips today? | [Research questions](020_discover/research-questions.md), interview notes, [themes](020_discover/themes.md), [insights](insights/README.md), [competitor scan](020_discover/021_context-library/02-competitors/competitor-scan.md) |
| 3 · Research | Who exactly are we designing for, and where does it hurt most? | [Organiser persona](030_research/persona-organiser.md), [payer persona](030_research/persona-payer.md), [journey map](030_research/journey-map.md), [opportunities](030_research/opportunities.md), [problem brief](030_research/problem-brief.md) |
| 4 · Ideate | What could we build, and which direction do we pick? | [Solutions](040_ideate/solutions.md), concept sketches, [user flow](040_ideate/user-flow.md) |
| 5 · Prototype | What does it look and feel like? | Clickable browser prototype in `050_prototype/app/`, [design system](050_prototype/design-system.md) |
| 6 · Test | Does it work for real people? | [Test plan](060_test/test-plan.md), session notes, [fixes](060_test/fixes.md), handoff package in `060_test/handoff/` |

The project is done when the prototype has been tested with 3 to 5 real people, fixed, and packaged for whoever builds it next.

## How to read the evidence

- **Every finding names its source.** `P01`, `P02`… are interview participants; `T01`, `T02`… are test sessions. Each has its own notes file, such as `P01_notes.md`.
- **Insights have their own hub.** The [insight hub](insights/README.md) lists every insight (`IN-01`…) with its sources, coded by research round: `R1-I05` is round 1, interview 05, the same interview as `P05`.
- **No source means it's an assumption.** Anything from the course brief or context is a hypothesis until research backs it up.
- **"To determine" means not decided yet**, on purpose.
- **Participants stay anonymous.** Recordings and personal data never go in the repo. See the [data rules](010_setup/data-rules.md).

## Background reading

| To understand… | Read |
|---|---|
| The product thinking so far | [Product draft](010_setup/product-draft.md) |
| The original brief, scenarios and 6-week plan (in Vietnamese) | [Project brief](000_project-brief/brief.md) |
| How people split costs today, hard cases and research questions (in Vietnamese) | [Project context](000_project-brief/context.md) |

## Working in this repo

`000_project-brief/` is given by the course and never edited. Each later phase has its own numbered folder; numbers go up in tens to leave room for extras (e.g. `025_competitors/`). `insights/` sits outside the phases because all of them use it. AI agents follow [CLAUDE.md](CLAUDE.md); project skills and agents live in `.claude/`, shared images in `assets/`.
