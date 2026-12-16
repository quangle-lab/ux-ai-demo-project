---
name: assumption-extraction
description: Step 1 of the assumption logger. Pulls beliefs out of the project files and, when the builder allows, connected sources (meetings, Drive, email), rewrites each as a testable statement and adds it to the assumption log as Untested. Use when the builder says "extract assumptions", "start the assumption log" or "find our assumptions".
---

# Assumption extraction

Turn everything the team believes into a list of testable assumptions. This skill finds and words assumptions. It never decides whether they are true; that is `evidence-matching`.

## Rules

- Follow `CLAUDE.md` and `010_setup/data-rules.md`. Never edit `000_project-brief/`.
- Everything extracted is an assumption, even if it sounds obvious or comes from the course context.
- Raw meeting transcripts, emails and documents from connectors are never saved in the repo. Only the anonymised one-line statement is saved.
- If a source contains personal data you can't remove cleanly, stop and tell the builder. Don't copy it anywhere.

## The assumption log

All three skills share one file. Use the path the builder chose. If no log exists yet, ask the builder where to put it (suggest `030_research/assumptions.md`) and don't create it without a yes.

Log format, one row per assumption:

| ID | We believe… | Type | Origin | Status | Evidence | Strength | Impact | Score | Zone | Next step |
|---|---|---|---|---|---|---|---|---|---|---|

This skill fills **ID, We believe…, Type, Origin** and sets **Status = Untested**. It leaves the other columns empty.

## Steps

### 1.1 Choose sources (builder validates ✅)

Ask the builder which sources to read for this run, and for connectors, which date range. Offer only those available:

| Source | How | Read for |
|---|---|---|
| Project files | local | `000_project-brief/brief.md`, `context.md`, `010_setup/product-draft.md`, `020_discover/principles.md`, `business-questions.md` |
| Team meetings | meeting connector (e.g. Fireflies, Meetings) | Beliefs the team says out loud |
| Shared docs | Drive or Docs connector | Team drafts, mentor feedback |
| Email or chat | Gmail or chat connector | Mentor or stakeholder messages |
| Desk research | web | Competitor pages, app reviews: context, never evidence |

Don't read a source the builder didn't approve.

### 1.2 Pull and anonymise (builder spot-checks ✅)

Read each source. Before anything leaves your working memory:
- replace names with roles ("the team", "mentor") or source IDs
- remove phone numbers, emails, handles, addresses, workplaces, account numbers and amounts

Show the builder 2–3 anonymised samples before going on.

### 1.3 Find beliefs

Look for:
- Explicit: "users want…", "people always…", "we think…", "obviously…"
- Implicit: what a scenario or design idea takes for granted. Example: "log a taxi in a few seconds" assumes the payer has their phone out and free at that moment.
- Hypotheses the course marks as such (context §2 table, "[to confirm]").

### 1.4 Rewrite as testable (builder validates ✅)

Rewrite each one as: **We believe [who] [does or feels what] when [situation].**
- One idea per statement. Split "and".
- Use observable behaviour where possible, not feelings about the product.
- Keep the original meaning. If unsure, keep the source's words in Origin.

### 1.5 Remove duplicates

Merge statements that say the same thing. Keep every origin on the merged row.

### 1.6 Tag

- **Type:** Desirability (do they want it), Viability (does it fit the group and its norms), Feasibility (can it be built), Usability (can they use it on the go).
- **Origin:** short pointer, e.g. `context §2`, `brief scenario 1`, `team meeting 2026-12-10`, `product-draft`. Add "(implicit)" when the source takes the belief for granted and you worded it.
- **ID:** `A01`, `A02`… continue from the highest existing ID. Never reuse or renumber.

## Gate A: hand-off

Show the builder the new rows and ask them to add missing ones, merge, reword or delete. Write to the log only after their OK. Then suggest running `evidence-matching`.
