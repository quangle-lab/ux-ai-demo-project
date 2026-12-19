---
name: evidence-matching
description: Step 2 of the assumption logger. Checks each assumption in the map against desk research and the project's anonymised interview and test notes, tags each source, and sets an Evidence score from 1 to 5. Desk research stops at 3; only P and T notes reach 4–5 or contradict a row. Use when the builder says "match evidence", "check our assumptions" or "update the assumption map" after new desk research, interviews or tests.
---

# Evidence matching

Check every assumption against what we know. This skill links and judges evidence. It never decides importance or priority; that is `risk-scoring`.

## Rules

- Follow `CLAUDE.md` and `010_setup/data-rules.md`.
- Two kinds of source, never mixed up:
  - **Desk research:** `020_discover/context-library/` (including `020_discover/context-library/02-competitors/competitor-scan.md`). We don't know how these sources reached their conclusions, so they count up to Evidence 3 and can never contradict a row.
  - **Our own notes:** `020_discover/interviews/P0x_notes.md`, `020_discover/insights.md`, `060_test/sessions/T0x_notes.md`. Only these reach 4–5 or contradict a row.
- AI output and synthetic users are never evidence.
- Never invent or paraphrase a quote into something the source doesn't say. Quote the note's words, under 25 words.
- "Chưa có nguồn" means no source at all.

## Inputs

- The assumption map (see `assumption-extraction`). If it doesn't exist, stop and suggest running that skill first.
- The sources above. If the P and T notes are empty, say so and use desk research only.

## Steps

### 2.1 Search

For each assumption, find passages about the same who, behaviour and situation. Read around each passage so the context is right.

### 2.2 Tag each source (builder validates ✅)

Desk research:

| Tag | What it is | What it shows | What it doesn't show |
|---|---|---|---|
| **Offered** | A product built or marketed something | What that company is betting on | That users want it or use it |
| **Reported** | One person's account in an article, review or forum | That it happened to at least one person | How common it is, or whether it holds for our users |
| **Measured** | A survey with a stated sample | Numbers for that sample | Vietnam or our target group, unless the sample says so |

Our own notes, by what kind of statement it is:

| Grade | What it is | Counts? |
|---|---|---|
| Behaviour | What the person did, observed or shown (artefact review, test action) | Yes, strongest |
| Account | What they say happened on a real past occasion ("On our last trip I…") | Yes |
| Opinion | What they think in general ("I think people…") | No |
| Hypothetical | What they would do ("I'd probably use…") | No |

### 2.3 Judge each match (builder validates ✅)

- **Supports:** the passage shows the belief held.
- **Contradicts:** the passage shows the opposite happened. Only Behaviour or Account from our own notes.
- **Unclear:** related but doesn't settle it. Say why in a few words.

### 2.4 Set Evidence

Count people, not files: an insight in `insights.md` that cites P01 is the same source as P01.

| Evidence | Rule |
|---|---|
| 1 | Nobody has checked. Chưa có nguồn. |
| 2 | Desk research only: one source, sources that point both ways, or only Offered |
| 3 | Desk research agrees across several Reported or Measured sources |
| 4 | 1 of our participants supports it (Behaviour or Account), none contradict |
| 5 | 2 or more of our participants support it, at least one with Behaviour, none contradict |

If any of our participants contradicts the row, write **Contradicted** (none support) or **Mixed** (some support, some contradict) at the start of **Source of evidence**, with the source IDs.

Fill **Evidence** and **Source of evidence**. Format: `**Reported**: [file](link): one line.` or `**P01** §After: "…"`.

### 2.5 Flag gaps and conflicts

List separately:
- rows still at Evidence 1, with which kind of person or question could test them
- Contradicted and Mixed rows, with what differs between the sources (group type, role: bookkeeper or member)

## Gate B: hand-off

Show the builder every change, most important first: Contradicted, Mixed, then rows that rose to 4–5. Write to the map only after their OK. Then suggest:
- updating the RQ status (Holds, Fails, Mixed) in `020_discover/research-questions.md`
- running `risk-scoring`
