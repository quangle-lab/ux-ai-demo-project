# Agent rules

Rules for any AI agent working in this repo. For orientation, read [README.md](demo-project/README.md) first.

## Before you work

- Read `000_project-brief/brief.md` and `000_project-brief/context.md`, then the latest phase folder.
- Never edit `000_project-brief/`. It is given by the course.

## Where things go

- Put each file in its phase folder (`010_`…`060_`). One file per practice step.
- Insights go in `insights/`, the insight hub, not in a phase folder.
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

## Insight hub

`insights/` is a separate site inside the project site, at `/insights/`. Its list, filters, search and related insights build themselves from the properties of the `IN-*.md` files. The top bar holds only the hub's sections: never list insights in a menu, because the list keeps growing.

- **Follow [`insights/rules.md`](insights/rules.md)** to add, reinforce or challenge an insight, and log every run in `insights/log.md`. Stop where the rules say stop.
- **Insight IDs:** `IN-01`, `IN-02`… everywhere in the repo. Never reuse a number.
- **Source codes:** in `insights/`, cite the round and source: `R1-I05-070` is round 1, interview 05, turn 070; `R2-S18` is round 2, survey answer 18. Every code is listed in `insights/sources.md`. Other files keep `P05-070` for the same turn.
- **Properties must match the page:** `quotes` and `sources` list exactly what the page quotes. Run `python3 insights/_tools/check-quotes.py` after any change.
- **Tags:** every insight has one `who/` tag and at most one `step/` tag, only from the list in [`insights/tags.md`](insights/tags.md). Follow its rules, and run `python3 insights/_tools/check-tags.py` after any change.
- When an insight's name, strength or file name changes, update the files that use it, including the report and the visual pages.

## Names on the hub

The project site (the hub) builds its menu from each page's title. Menu names stay on one line.

- **Use just the name of the document or section,** in English and about 25 characters at most: "Journey map", not "Journey map: sharing costs on a group trip".
- **Put any extra detail after ": " or " · " in the title.** The menu drops what follows; the page heading keeps it. Insight titles are the ID and the name (`IN-01 · …`); keep the name as short as the meaning allows.
- **If the first part of the title isn't the document's name,** add a `nav_title` property, such as `nav_title: Organiser persona` for "Linh: the Easygoing Traveller and Careful Organiser".
- **The menu cuts longer names with "…".** That's a fallback, so shorten the name instead of relying on it.
- After adding or renaming a page, check its name in the menu.

## Visual pages

Some `.md` files in `030_research/` have a standalone HTML page, named in their `profile` or `visual` property. The pages are written by hand, so nothing updates them automatically.

| Page | Main source | Also uses |
|---|---|---|
| `persona-profile.html` | `persona-organiser.md` | – |
| `persona-payer-profile.html` | `persona-payer.md` | – |
| `journey-map-visual.html` | `journey-map.md` | `persona-organiser.md` |
| `opportunities-visual.html` | `opportunities.md` | `journey-map.md` (phases, steps, lowest point), `persona-organiser.md`, `insights/` (names, strength, number of people, file names) |

- **The `.md` is the source of truth.** Change it first, then the page. Never put a claim, rating or source code in a page that its sources don't have. If someone asks for a content change on a page, make it in the `.md` too.
- **Update both in the same task.** When you change a source, check every page that uses it, not only its main page.
- **Pages may shorten the text, but not change its meaning.** Keep numbers, ratings, order, source codes, "No data" and *(assumption)* the same wherever the page shows them. Remove from the page what was removed from the `.md`.
- **Change only the affected content.** Keep the layout, styles and illustrations unless the builder asks. If a change doesn't fit the layout, ask.
- **Update what is drawn from the content too:** the feeling curve, faces and "Lowest point" tag in the journey map; the `INSIGHTS`, `PHASES`, `STEPS` and `OPPS` data and the notes in the opportunity maps.
- **Before finishing,** compare each changed page with its sources, open it in a browser, and set its `date_checked` meta tag to the day you checked it.
- A new visual page needs the `profile` or `visual` property in its `.md`, a link under the title, and a row in this table.

## The builder decides

- The target group, the solution form, which hard cases to solve and which concept to pick are the builder's calls.
- Offer options with trade-offs and evidence. Don't choose silently.
- The scope, the top assumptions to research and the research methods are also the builder's calls. Ask for each decision at the step that needs it, and let the builder review each step before starting the next.

## Data

- Follow [`010_setup/data-rules.md`](010_setup/data-rules.md): what you may read and write, and how to anonymise notes.
