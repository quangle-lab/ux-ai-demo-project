# Agent rules

Rules for any AI agent working in this repo. For orientation, read [README.md](demo-project/README.md) first.

## Before you work

- Read `000_project-brief/brief.md` and `000_project-brief/context.md`, then the latest phase folder.
- Never edit `000_project-brief/`. It is given by the course.

## Where things go

- Put each file in its phase folder (`010_`…`060_`). One file per practice step.
- Use the file names the folder already has. Ask before adding, renaming or moving folders.
- Before drafting a new kind of file, agree its format with the builder or follow the template they point to.
- Don't add status, progress or decision logs to `README.md` or this file. They belong in the phase files.

## Research integrity

- Claims in `context.md` are hypotheses. Never present them as findings.
- Every insight or test finding cites a source ID (`P01`, `T01`…). Without a source, label it an assumption.
- Never invent participants, quotes, numbers or test results. If something is missing, say so and leave a placeholder.
- Interview questions ask about real past events ("On your last trip…"), not opinions or hypotheticals.
- Research and interview questions are open: how, what, who, when, where. No yes/no questions, no "A, B or C" choices, no lists of suggested answers, and nothing that presumes a problem ("what went wrong").
- Desk research (the context library, the competitor scan) is evidence of level 3 at most, because we don't know how its sources reached their conclusions. Only `P` and `T` notes reach 4–5.

## Assumption map

`020_discover/assumptions.md` follows the [assumptions-map template](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/work/assumptions-map.md). The `assumption-extraction`, `evidence-matching` and `risk-scoring` skills keep it.

- Each row quotes the brief or context word for word. "We believe that..." restates it without claiming more than the quote says. Beliefs found anywhere else go in only with the builder's OK.
- Rows sit in four groups: **User** (what people do), **Problem** (pains they have), **Solution** (how a solution works for them), **Business** (the market and the model).
- Use the template's terms: Importance (3–5), Evidence (1–5), Source of evidence, How to test, the priority grid and To test.

## Metadata

- Every research file and generated document starts with Obsidian properties (YAML front matter):

  ```yaml
  ---
  date_checked: 2026-12-19
  author: Claude (AI agent)
  ---
  ```

- `date_checked`: the day the content was last checked against its sources, as `YYYY-MM-DD`. Update it when you re-check.
- `author`: who wrote the file. Agents write `Claude (AI agent)`; files the builder writes use the builder's name or handle.
- Keep any existing properties (such as `title`) and add these two.

## The builder decides

- The target group, the solution form, which hard cases to solve and which concept to pick are the builder's calls.
- Offer options with trade-offs and evidence. Don't choose silently.
- The scope, the top assumptions to research and the research methods are also the builder's calls. Ask for each decision at the step that needs it, and let the builder review each step before starting the next.

## Data

- Follow [`010_setup/data-rules.md`](010_setup/data-rules.md): what you may read and write, and how to anonymise notes.
