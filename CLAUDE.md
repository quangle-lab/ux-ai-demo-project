# Agent rules

Rules for any AI agent working in this repo. For orientation, read [README.md](README.md) first.

## Before you work

- Read `000_project-brief/brief.md` and `000_project-brief/context.md`, then the latest phase folder.
- Never edit `000_project-brief/`. It is given by the course.

## Where things go

- Put each file in its phase folder (`010_`…`060_`). One file per practice step.
- Use the file names the folder already has. Ask before adding, renaming or moving folders.
- Don't add status, progress or decision logs to `README.md` or this file. They belong in the phase files.

## Research integrity

- Claims in `context.md` are hypotheses. Never present them as findings.
- Every insight or test finding cites a source ID (`P01`, `T01`…). Without a source, label it an assumption.
- Never invent participants, quotes, numbers or test results. If something is missing, say so and leave a placeholder.
- Interview questions ask about real past events ("On your last trip…"), not opinions or hypotheticals.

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

## Data

- Follow [`010_setup/data-rules.md`](010_setup/data-rules.md): what you may read and write, and how to anonymise notes.
