---
date_checked: 2026-12-29
author: Claude (AI agent)
---

# Hub rules

How a new insight gets into the hub. Adapted from the course's [insight hub rules](https://github.com/vannguyen2910/ai-design-workflow/blob/main/assets/starter-files/course-case/insight-hub-rules.md), as a first setup to try and adjust.

**To run them,** give the AI agent the new insight and say: "Run the hub rules for this insight. Follow each step, write the log, and stop wherever the rules say stop." Commit first, so there's a version to go back to.

## Step 0 · Gate

An insight enters only when it meets **every** condition. If one is missing, don't add or merge it. Log it as `REJECTED` with the reason.

| # | Condition | How to check |
|---|---|---|
| G1 | It has a Decision it serves, a statement of who needs what and when, and a strength | Read the file |
| G2 | Every source code is real and every quote matches its source word for word | Run `python3 insights/_tools/check-quotes.py` for interviews. Check other sources by hand |
| G3 | It says what the sources don't tell us | Read "Limits" |
| G4 | It has the results of the five Challenge questions, including any opposing view | Read "Challenge" |
| G5 | A belief with no evidence is marked *(assumption)*, not written as an insight | Read the file |

The five Challenge questions:

1. Where does it say more than the data?
2. Which source could mislead?
3. What are three other explanations?
4. Which data contradicts it or was left out?
5. What new data would prove it wrong?

## Step 1 · Compare with the cards

Compare the new insight with every card on three points:

- **User:** the same people in the same situation?
- **Problem:** the same behaviour or difficulty?
- **Decision:** does it serve the same decision?

Then choose **one** result:

| Result | When |
|---|---|
| `REINFORCE` | All three match, and it brings at least one source code the card doesn't have |
| `NEW` | No card matches on two points or more |
| `CONTRADICT` | Same user and situation, but the opposite conclusion |
| `UNSURE` | Everything else: two of three match, or you aren't certain |

Between `REINFORCE` and `UNSURE`, choose `UNSURE`. If the card has no Decision yet, the third point can't be compared, so it can't be `REINFORCE`.

## Step 2 · Act

| Result | What the agent does | Stop and ask the builder? |
|---|---|---|
| `REINFORCE` | Adds the new source codes and quotes to the card, then works out the strength again. **Doesn't touch the statement.** | No |
| `NEW` | Creates a card with the next ID from `insights/_templates/insight.md`, then tags it (Step 3) | No |
| `CONTRADICT` | **Doesn't merge.** Creates a card, tags it (Step 3), links the two with `pulls_against`, and notes it under Challenge in both | **Yes.** The builder decides which is right, or whether both are, for different groups |
| `UNSURE` | Leaves the cards alone. Logs the two closest ones, and what matches and what differs | **Yes** |

**Strength** counts the people who back the insight, out of the eight interviewed: 1–2 weak, 3–5 medium, 6–7 high, 8 very high. More quotes from the same person don't raise it. This scale only fits round 1: before adding another round, the builder decides how to count it.

## Step 3 · Tag a new card

1. Tag the card by the rules in [Tags](tags.md).
2. Have a second agent tag it blind. Give it only `insights/tags.md` and the card's statement, never the card, your tags or your reasons.
3. Run `python3 insights/_tools/check-tags.py`. It proves the tags are valid, not that they're right.
4. Log the tags with the words from the statement behind each one.

**If the two agents disagree, or no tag fits, stop and ask the builder.** `REINFORCE` never changes tags, because the statement stays the same.

## Always

- Use only source codes listed in [Sources](sources.md).
- Log every change, and every run that changes nothing.
- Keep opposing views on the same page as the insight.
- Copy quotes word for word. `(…)` marks a cut.

## Never

- Merge two statements into a new sentence. Merging only means adding sources.
- Delete or soften an opposing view.
- Mark a decision as accepted, or rank opportunities.
- Change an existing card beyond its sources, quotes, strength, `pulls_against` and Challenge. Its tags change only when the builder decides.
- Use a tag as evidence, or let it affect the strength.
- Add an insight that didn't pass the gate, however sensible it sounds.

## After a run

1. The builder reads the [log](log.md) and decides every `UNSURE` and `CONTRADICT`.
2. The builder opens any two cards and checks their sources against the log.
3. Check the hub: the list, filters, search and related insights build themselves from the insight files.
4. If a new card isn't linked to any opportunity, note it in the log. Don't drop it.
