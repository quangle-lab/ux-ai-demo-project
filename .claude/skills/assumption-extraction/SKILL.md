---
name: assumption-extraction
description: Step 1 of the assumption logger. Breaks the project brief and context into assumptions, quotes each one word for word, restates it as "We believe that...", sorts it into User, Problem, Solution or Business, and adds it to the assumption map. Use when the builder says "extract assumptions", "break the brief", "start the assumption map" or "find our assumptions".
---

# Assumption extraction

Turn what the brief and context take for granted into a list of assumptions. This skill finds and words assumptions. It never judges whether they are true; that is `evidence-matching`.

## Rules

- Follow `CLAUDE.md` and `010_setup/data-rules.md`. Never edit `000_project-brief/`.
- Everything extracted is an assumption, even if it sounds obvious.
- Each row starts with the brief's or context's own words, quoted exactly. Never rewrite the quote.
- Beliefs found anywhere else (the context library, meetings, mentor feedback) go in only with the builder's OK, with their source in **Quoted from**.
- Raw meeting transcripts, emails and documents from connectors are never saved in the repo.
- If a source contains personal data you can't remove cleanly, stop and tell the builder. Don't copy it anywhere.

## The assumption map

All three skills share `020_discover/assumptions.md`, which follows the [assumptions-map template](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/work/assumptions-map.md). If the builder points to another path, use that. Don't create a new map without a yes.

The map has four tables, one per group (User, Problem, Solution, Business), each with these columns:

| # | Quote | Quoted from | We believe that... | Importance | Evidence | Source of evidence | How to test |
|---|---|---|---|---|---|---|---|

This skill fills **#, Quote, Quoted from, We believe that...** and the group. It leaves the other columns empty for `evidence-matching` and `risk-scoring`.

## Steps

### 1.1 Choose sources (builder validates ✅)

By default, read `000_project-brief/brief.md` and `000_project-brief/context.md`. Ask the builder before reading anything else, and which date range for connectors:

| Source | How | Read for |
|---|---|---|
| Brief and context | local | Every row's quote. Always read. |
| Project files | local | `010_setup/product-draft.md`, `020_discover/business-questions.md`: beliefs the team added |
| Team meetings | meeting connector | Beliefs the team says out loud |
| Shared docs | Drive or Docs connector | Team drafts, mentor feedback |
| Email or chat | Gmail or chat connector | Mentor or stakeholder messages |

Don't read a source the builder didn't approve.

### 1.2 Break the brief

Go through the brief line by line, then the context sections. For each line, write down what has to be true for it to hold. Look for:

- Explicit claims: "hiếm khi ai ghi lại", "Thường chỉ một đến hai người trả tiền".
- What a scenario takes for granted. Example: "ghi khoản đó trong vài giây" assumes the payer logs it themself, on a phone, right away.
- Hypotheses the context marks as such (the §2 table, "[to confirm]").
- Places where the brief and the context disagree. Keep both quotes on one row and say they disagree.

### 1.3 Quote and restate (builder validates ✅)

For each assumption:

- **Quote:** the exact words, in Vietnamese, in quotation marks. Several short quotes can be joined with " · ".
- **Quoted from:** `brief`, `brief, scenario 2`, `context §3` and so on, linked to the file.
- **We believe that...:** [who] [does or wants what] [when]. One idea per row; split on "and". Keep the quote's subject: if the brief says "người giữ sổ", don't change it to "the group". Don't add numbers or details the quote doesn't have.

### 1.4 Group

| Group | What goes in it | Example |
|---|---|---|
| User | What we assume people do today: their actions and habits | "hiếm khi ai ghi lại" |
| Problem | The problems we assume they have | "Một người trả lẻ tẻ cả chuyến, khó nhớ hết…" |
| Solution | How we assume a solution works for them, as the scenarios describe it | "Một người nhập hết, người khác không thấy ngay" |
| Business | The market and the model around the solution | "Chia tiền trong app ngân hàng hoặc ví điện tử" |

### 1.5 Remove duplicates and number

- Merge rows that say the same thing. Keep every quote on the merged row.
- **#:** `A01`, `A02`… continue from the highest existing ID. Never reuse or renumber, because other files link to the IDs.

## Gate A: hand-off

Show the builder the new rows by group, plus any beliefs from other sources listed separately. Ask them to add, merge, reword, move or delete. Write to the map only after their OK. Then suggest running `evidence-matching`.
