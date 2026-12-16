---
name: risk-scoring
description: Step 3 of the assumption logger. Scores each assumption in the log by impact if wrong and strength of evidence, places it on a 2×2 map, ranks the riskiest and proposes a next step (research question, past-event interview prompt or test hypothesis). Use when the builder says "score the assumptions", "what are our riskiest assumptions" or "make the assumption map".
---

# Risk scoring

Decide which assumptions to test first. Impact is the builder's judgment. This skill proposes scores and reasons; the builder decides.

## Rules

- Follow `CLAUDE.md` and `010_setup/data-rules.md`.
- Evidence strength comes only from the Status set by `evidence-matching`. Don't re-judge evidence here.
- Interview prompts ask about real past events ("On your last trip…"), never opinions or hypotheticals.
- Picking which risks to act on is the builder's call. Offer options with reasons; don't choose silently.

## Inputs

The assumption log. If Status is empty for any row, stop and suggest running `evidence-matching` first.

## Steps

### 3.1 Propose impact (builder validates ✅)

For each assumption, propose **Impact if wrong** with a one-line reason:

| Impact | Meaning |
|---|---|
| 3 High | The concept or target group no longer works |
| 2 Medium | A main flow or screen must change |
| 1 Low | A detail changes |

### 3.2 Evidence score

Take it from Status:

| Status | Evidence score |
|---|---|
| Supported | 3 |
| Weak, Mixed | 2 |
| Untested | 1 |

A Contradicted assumption is not "risky to test". It's already known to be wrong. Set Zone to **Revise**, leave Score empty, skip step 3.3 for it and move it to the top of the hand-off.

### 3.3 Place on the map

| Zone | Impact | Evidence | Meaning |
|---|---|---|---|
| Test first | 2–3 | 1–2 | Big if wrong, little proof |
| Build on | 2–3 | 3 | Safe to design on |
| Monitor | 1 | 1–2 | Check later if cheap |
| Park | 1 | 3 | Ignore for now |

Fill **Impact**, **Score** (`impact × (4 − evidence)`, higher means riskier) and **Zone**.

### 3.4 Rank (builder validates ✅)

List the top 3–5 by Score, with Revise rows first. The builder picks which ones to act on.

### 3.5 Propose next steps (builder validates ✅)

For each picked risk, propose one:
- **Research question** for `020_discover/research-questions.md`
- **Interview prompt** about a real past event, for the next round with `interviews/guide.md`
- **Test hypothesis** for `060_test/test-plan.md`: "If [assumption] is true, [T participants] will [observable action]. Pass: [signal]. Fail: [signal]."

### 3.6 Write out (builder validates ✅)

After the builder's OK, write Next step into the log. Offer, without doing it unasked, to copy the top risks into `030_research/problem-brief.md` or Week 4 concept inputs.

## Gate C: hand-off

Show: Revise list, ranked Test first list with next steps, and a count per zone. Optionally draw the 2×2 as a quadrant chart.
