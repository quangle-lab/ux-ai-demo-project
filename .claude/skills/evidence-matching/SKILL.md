---
name: evidence-matching
description: Step 2 of the assumption logger. Checks each assumption in the log against the project's anonymised interview and test notes, attaches source IDs and short quotes, and sets a status (Supported, Weak, Contradicted, Mixed, Untested). Use when the builder says "match evidence", "check our assumptions" or "update the assumption log" after new interviews or tests.
---

# Evidence matching

Check every assumption against real evidence from this project. This skill only links and judges evidence. It never scores risk; that is `risk-scoring`.

## Rules

- Follow `CLAUDE.md` and `010_setup/data-rules.md`.
- Evidence comes only from the builder's own anonymised notes: `020_discover/interviews/P0x_notes.md`, `020_discover/insights.md`, `060_test/sessions/T0x_notes.md`.
- The course context, desk research, AI output and synthetic users are never evidence. They can't move an assumption away from Untested.
- Never invent or paraphrase a quote into something the note doesn't say. Quote the note's words, under 25 words.
- No source ID, no status change.

## Inputs

- The assumption log the builder chose (see `assumption-extraction`). If it doesn't exist, stop and suggest running that skill first.
- All evidence files listed above. If they are empty, say so, leave every status Untested, and list what each assumption would need.

## Steps

### 2.1 Search

For each assumption, read the evidence files and find passages about the same who, behaviour and situation. Read around the passage so the context is right.

### 2.2 Cite (builder validates ✅)

For each match, record: source ID, section or line, and the quote. Format: `P01 §Settling up: "…"`.

### 2.3 Judge each match (builder validates ✅)

For each match, decide one of:
- **Supports:** the passage shows the belief held in a real event.
- **Contradicts:** the passage shows the opposite happened.
- **Unclear:** related but doesn't settle it. Say why in a few words.

### 2.4 Grade strength (builder validates ✅)

Grade each match by what kind of statement it is:

| Grade | What it is | Counts? |
|---|---|---|
| Behaviour | What the person did, observed or shown (screenshot described, test action) | Yes, strongest |
| Account | What they say happened on a real past occasion ("On our last trip I…") | Yes |
| Opinion | What they think in general ("I think people…") | No |
| Hypothetical | What they would do ("I'd probably use…") | No |

### 2.5 Set status

Using only matches graded Behaviour or Account. Count people, not files: an insight in `insights.md` that cites P01 is the same source as P01.

| Status | Rule |
|---|---|
| Supported | 2 or more different sources support it, none contradict |
| Weak | Exactly 1 source supports it, none contradict |
| Contradicted | At least 1 source contradicts it, none support |
| Mixed | Sources both support and contradict |
| Untested | No counting matches |

Fill **Status**, **Evidence** (source IDs and quote pointers) and **Strength** (the best grade found).

### 2.6 Flag gaps and conflicts

List separately:
- assumptions still Untested, with which kind of person or question could test them
- Mixed ones, with what differs between the sources (group type, role: bookkeeper or member)

## Gate B: hand-off

Show the builder every status change, most important first: Contradicted, Mixed, Supported. Write to the log only after their OK. Then suggest running `risk-scoring`.
