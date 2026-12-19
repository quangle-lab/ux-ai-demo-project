---
date_checked: 2026-12-20
author: Claude (AI agent)
---

# Context library

Everything we know about the problem space before and outside our own interviews: the course's product context, the competitor scan and public sources. One file per source, each saying where it came from and when it was checked.

> **Context, not evidence.** These files can suggest assumptions, research questions and interview prompts. They can't mark an assumption *Supported*: we don't know how their sources reached their conclusions, so desk research counts as evidence level 3 at most. Only participant (`P01`…) and test (`T01`…) notes reach 4–5.
>
> About half the sources are from outside Vietnam (US App Store listings and reviews, a US survey, a US/EU travel forum). The **Market** column below says which.

**Contents:** [What we know so far](#what-we-know-so-far) · [Coverage map](#coverage-map) · [Source index](#source-index) · [Gaps and to check](#gaps-and-to-check) · [For maintainers](#for-maintainers)

## What we know so far

A short summary of what the sources say, grouped by the brief's four scenarios. Every line is a lead to test in interviews, not a finding. Each line links to the files it comes from.

### Current workarounds and joining

- **One person ends up keeping the books.** Even when the app supports sharing, the organiser or "treasurer" logs for everyone. ([Rick Steves forum](03-user-voices/src-ricksteves-forum-non-app-member.md), [Splitwise reviews](03-user-voices/src-splitwise-appstore-reviews.md), [Spliit](02-competitors/app-spliit.md), [Chia Tiền Nhóm](02-competitors/app-chia-tien-nhom.md), [spreadsheets](02-competitors/app-spreadsheet.md))
- **Getting everyone to install or sign up is a common reason to drop an app.** Answers seen: join by link with no account (Spliit), a web view (Settle Up), a shared sheet, or pen and paper. ([Rick Steves forum](03-user-voices/src-ricksteves-forum-non-app-member.md), [Splitwise reviews](03-user-voices/src-splitwise-appstore-reviews.md), [Settle Up](02-competitors/app-settle-up.md), [Spliit](02-competitors/app-spliit.md))
- **The group chat now has its own split.** Zalo's "Chia tiền nhóm" sends an even-split request per bill inside the chat. It isn't a running trip ledger. ([Zalo news](04-news-and-surveys/src-zalo-group-split.md), [Zalo flow](02-competitors/app-zalo-chia-tien-nhom.md))
- **Spreadsheets are the classic way.** One person owns the sheet. Sources describe it as hard to use on a phone and with no reminders. No Vietnamese source was found. ([spreadsheets](02-competitors/app-spreadsheet.md))

### Scenario 1: log a cost in seconds

- Apps keep adding fast with a default ("paid by you, split equally") or by starting from who paid. ([Splitwise](02-competitors/app-splitwise.md), [Settle Up](02-competitors/app-settle-up.md))
- A Vietnamese reviewer finds ticking every member for each expense tedious. ([Chia Tiền Nhóm](02-competitors/app-chia-tien-nhom.md))

### Scenario 2: split a meal by dish

- Splitting by item is rarely offered. Splitwise puts it in the paid Pro plan; Zalo's request is even split only. ([competitor scan](02-competitors/competitor-scan.md), [Splitwise](02-competitors/app-splitwise.md), [Zalo flow](02-competitors/app-zalo-chia-tien-nhom.md))
- Even split versus by item is a social choice as well as a maths one: people stay silent or overpay for fear of looking petty. ([CafeF](04-news-and-surveys/src-cafef-reunion-bill.md))
- In a US survey, splitting fairly when friends have different spending priorities is a top stress point on group trips. ([Experian](04-news-and-surveys/src-experian-group-travel-survey.md))

### Scenario 3: settle in one round

- **Two models:** split later (log who paid, settle at the end) or pay in first (a group fund). MoMo suggests mixing them on trips. ([MoMo blog](04-news-and-surveys/src-momo-blog-split-apps.md), [MoMo Quỹ Nhóm](02-competitors/app-momo-quy-nhom.md), [competitor scan](02-competitors/competitor-scan.md))
- **The payer finds chasing small debts awkward.** Built-in reminders are pitched as the fix. ([Tuổi Trẻ](04-news-and-surveys/src-tuoitre-office-food-debts.md), [MoMo Quỹ Nhóm](02-competitors/app-momo-quy-nhom.md), [Chia Tiền Nhóm](02-competitors/app-chia-tien-nhom.md), [spreadsheets](02-competitors/app-spreadsheet.md))
- **Taking turns to pay** is a way to settle without transfers. Settle Up builds it in as "who pays next". ([Rick Steves forum](03-user-voices/src-ricksteves-forum-non-app-member.md), [Settle Up](02-competitors/app-settle-up.md))

### Scenario 4: see your own share privately

- In most products checked, every member sees every expense or fund transaction. ([competitor scan](02-competitors/competitor-scan.md), [Splitwise](02-competitors/app-splitwise.md), [Settle Up](02-competitors/app-settle-up.md), [Spliit](02-competitors/app-spliit.md), [MoMo Quỹ Nhóm](02-competitors/app-momo-quy-nhom.md))
- Tricount reviewers ask for a "my expenses only" view. This is a request, not evidence of a privacy need. ([Tricount](02-competitors/app-tricount.md))

## Coverage map

Which products and workarounds each part of the library covers. A blank cell is a gap (see [Gaps and to check](#gaps-and-to-check)).

| Product or workaround | Market | Competitor scan (scores) | How it's used (flow, screenshots) | What users say |
|---|---|---|---|---|
| Splitwise | Global (US store) | ✓ | [app-splitwise](02-competitors/app-splitwise.md) | [US reviews](03-user-voices/src-splitwise-appstore-reviews.md) |
| Tricount | Global (US store) | ✓ | [app-tricount](02-competitors/app-tricount.md) | US reviews 2026 (in app file); older ones in scan |
| Settle Up | Global (US store) | ✓ | [app-settle-up](02-competitors/app-settle-up.md) | US reviews 2025–26 (in app file) |
| Spliit | Global (US store) | ✓ | [app-spliit](02-competitors/app-spliit.md) | 4 US reviews (in app file); GitHub issues in scan |
| Splid | Global | ✓ | | Reviews in scan only |
| Chia Tiền Nhóm | Vietnam | ✓ | [app-chia-tien-nhom](02-competitors/app-chia-tien-nhom.md) | VN reviews 2026 (in app file) |
| MoMo Quỹ Nhóm | Vietnam | ✓ | [app-momo-quy-nhom](02-competitors/app-momo-quy-nhom.md) | None found |
| Techcombank group fund | Vietnam | ✓ | | |
| Zalo "Chia tiền nhóm" | Vietnam | | [app-zalo-chia-tien-nhom](02-competitors/app-zalo-chia-tien-nhom.md) (no screenshot) | None found |
| Other bank split-bill requests | Vietnam | | | Mentioned in [MoMo blog](04-news-and-surveys/src-momo-blog-split-apps.md) and [Tuổi Trẻ](04-news-and-surveys/src-tuoitre-office-food-debts.md), no bank named |
| Spreadsheets | Outside VN | | [app-spreadsheet](02-competitors/app-spreadsheet.md) | 1 first-person article (in app file) |
| Pen and paper, memory | US | | | [Rick Steves forum](03-user-voices/src-ricksteves-forum-non-app-member.md), [Experian](04-news-and-surveys/src-experian-group-travel-survey.md) |
| Taking turns to pay | US | | Settle Up's "who pays next" | [Rick Steves forum](03-user-voices/src-ricksteves-forum-non-app-member.md) |

Left out of the scan on purpose: Ví Ting (listing last updated February 2025) and ZaloPay (no split feature found).

## Source index

The library has four folders, one per kind of source:

```text
context-library/
  README.md                 this page
  01-product-context/       the course's brief and context, summarised
  02-competitors/           the competitor scan, plus one file per product or workaround
  03-user-voices/           forum threads and review sets
  04-news-and-surveys/      articles, vendor blogs and surveys
```

Screenshots for `02-competitors/` live in [`assets/context-library/app-usage/`](../../assets/context-library/app-usage/). They are vendor marketing or guide images, not observed use.

All library files were checked on 2026-12-19. The competitor scan was checked on 2026-12-16. Reliability is copied from each file's header; "features / real use" means the vendor's own material is fair for what the app offers but staged for how people use it.

### 01 · Product context

| File | Type | Origin | Market | Reliability | Good for |
|---|---|---|---|---|---|
| [product-context.md](01-product-context/product-context.md) | Project's own material | [brief](../../000_project-brief/brief.md), [context](../../000_project-brief/context.md) | n.a. | Hypotheses only | Scenarios, hard cases, starting hypotheses |

No PRD, past research, reviews or tickets exist for this project yet. Add them here, one file each, if any turn up.

### 02 · Competitors

The scan scores each product; the `app-*` files show how each one is used, step by step, with official screenshots.

| File | Type | Origin | Market | Reliability | Good for | Anonymised |
|---|---|---|---|---|---|---|
| [competitor-scan.md](02-competitors/competitor-scan.md) | Competitor analysis | Official pages and store listings | VN + global | Marketing pages, not hands-on | Scores on capture, joining, splitting, settling up and privacy for 8 products; direction; complaints | n.a. |
| [app-zalo-chia-tien-nhom.md](02-competitors/app-zalo-chia-tien-nhom.md) | News description of the flow; no screenshot | [znews.vn](https://znews.vn/nhung-cap-nhat-quan-trong-tren-zalo-trong-thang-2-post1625524.html) | Vietnam | Medium; not checked in app | Zalo in-chat even-split request, step by step. Pairs with the Zalo news file. | n.a. |
| [app-momo-quy-nhom.md](02-competitors/app-momo-quy-nhom.md) | Vendor guide screenshots (3) + guide | [momo.vn](https://www.momo.vn/tai-chinh/quy-nhom) | Vietnam | Medium flow (2024 images) / low real use | Fund-first flow: create, invite, top up, remind; full visibility | y (account photo and name cropped out) |
| [app-chia-tien-nhom.md](02-competitors/app-chia-tien-nhom.md) | Store screenshots (4) + VN reviews | [App Store VN](https://apps.apple.com/vn/app/id1665079610) | Vietnam | Medium features / low real use | Vietnamese trip app: per-member balances, payment suggestions, reminders | y (no reviewer names) |
| [app-splitwise.md](02-competitors/app-splitwise.md) | Store screenshots (5) + listing | [App Store](https://apps.apple.com/us/app/splitwise/id458023433) | Global (US store) | Medium features / low real use | Default equal split, edit history, record a payment; itemising is paid. Pairs with the Splitwise reviews file. | y (no reviewer names) |
| [app-tricount.md](02-competitors/app-tricount.md) | Store screenshots (4) + US reviews | [App Store](https://apps.apple.com/us/app/tricount/id349866256) | Global (US store) | Medium features / low real use | Weights per person, multi-currency; users ask for a "my expenses" view | y (no reviewer names) |
| [app-settle-up.md](02-competitors/app-settle-up.md) | Store screenshots (5) + US reviews | [App Store](https://apps.apple.com/app/id737534985) | Global (US store) | Medium features / low real use | "Who pays next" (taking turns), minimise debts, paid receipts | y (no reviewer names) |
| [app-spliit.md](02-competitors/app-spliit.md) | Store screenshots (4) + US reviews | [App Store](https://apps.apple.com/app/id6737742507) | Global (US store) | Medium features / low real use (4 reviews) | No-account link groups; anyone with the link can edit | y (no reviewer names) |
| [app-spreadsheet.md](02-competitors/app-spreadsheet.md) | Add-on listing screenshots (2) + how-to + first-person article | [Workspace Marketplace](https://workspace.google.com/marketplace/app/splitsheet/704628576470), [chandoo.org](https://chandoo.org/wp/how-to-sharing-trip-expenses-using-excel), [androidauthority.com](https://www.androidauthority.com/excel-sheets-vs-splitwise-3493094/) | Outside VN | Low–medium | The classic way: one person's sheet, row per expense, formulas; hard on a phone | y (profile photo and URL cropped; author name not used) |

### 03 · User voices

| File | Type | Origin | Market | Reliability | Good for | Anonymised |
|---|---|---|---|---|---|---|
| [src-ricksteves-forum-non-app-member.md](03-user-voices/src-ricksteves-forum-non-app-member.md) | Forum thread | [community.ricksteves.com](https://community.ricksteves.com/travel-forum/tech-tips/recommendations-for-expense-sharing-apps-but-there-s-a-catch) | US/EU travel | Low | Members who won't install an app; taking turns to pay | y (usernames removed) |
| [src-splitwise-appstore-reviews.md](03-user-voices/src-splitwise-appstore-reviews.md) | App store reviews | [apps.apple.com](https://apps.apple.com/us/app/splitwise/id458023433) | US | Low (few reviews, one from 2018) | Family bookkeeper; sign-up friction; itemising | y (handles removed) |

### 04 · News and surveys

| File | Type | Origin | Market | Reliability | Good for | Anonymised |
|---|---|---|---|---|---|---|
| [src-momo-blog-split-apps.md](04-news-and-surveys/src-momo-blog-split-apps.md) | Vendor blog | [momo.vn](https://www.momo.vn/tai-chinh/blog/app-chia-tien-5307) | Vietnam | Low–medium (favours MoMo) | Pay-in-first vs split-later framing, deposit risk | n.a. |
| [src-cafef-reunion-bill.md](04-news-and-surveys/src-cafef-reunion-bill.md) | Lifestyle article | [cafef.vn](https://cafef.vn/vi-sao-bay-gio-nhieu-nguoi-di-hop-lop-lai-chia-hoa-don-rach-roi-188261019085955528.chn) | Vietnam | Low (opinion, no data) | Even split vs by-item as a social choice; fear of looking petty | y (author omitted) |
| [src-tuoitre-office-food-debts.md](04-news-and-surveys/src-tuoitre-office-food-debts.md) | Reader column | [tuoitre.vn](https://tuoitre.vn/dat-do-an-gium-ca-phong-toi-met-moi-vi-sau-do-phai-di-doi-no-nhung-khoan-vat-vai-chuc-ngan-10026111520333159.htm) | Vietnam | Low–medium (one person's account) | Colleague payer chasing small debts; reminders | y (author removed) |
| [src-zalo-group-split.md](04-news-and-surveys/src-zalo-group-split.md) | Product-update news | [znews.vn](https://znews.vn/nhung-cap-nhat-quan-trong-tren-zalo-trong-thang-2-post1625524.html) | Vietnam | Medium; not checked in app | Zalo's in-chat even-split request. Pairs with the Zalo app-usage file. | n.a. |
| [src-experian-group-travel-survey.md](04-news-and-surveys/src-experian-group-travel-survey.md) | Commissioned survey | [experian.com](https://www.experian.com/blogs/ask-experian/survey-financial-stress-of-traveling-with-friends/) | US | Medium-low (US sample, method partly shown) | Size of money stress on friend trips; age and tracking habits | n.a. |

## Gaps and to check

### Gaps between the library and the competitor scan

The competitor scan was checked three days before the library. To bring it up to date (with the `competitor-scan` skill):

- [ ] Add rows or notes for workarounds the scan marks "not covered": Zalo "Chia tiền nhóm", spreadsheets, pen and paper or memory, taking turns to pay.
- [ ] Re-check scores the library may change:
  - Splitwise privacy (?): screenshots show every member sees each expense and its edit history.
  - Splitwise joining (?): a family organiser stopped because relatives wouldn't sign up.
  - Chia Tiền Nhóm privacy (?): an eye icon may hide amounts.
  - Chia Tiền Nhóm splitting: the screenshot shows amounts edited per person.
  - Tricount privacy (?): reviewers ask for a "my expenses only" view.
  - Settle Up settling up: "who pays next" isn't mentioned.
- [ ] Refresh the scan's complaints with the 2026 reviews in the app-usage files (Tricount, Settle Up, Chia Tiền Nhóm, Spliit).
- [ ] Re-check at the vendor the joining, QR and reminder facts that four app-usage files took from the scan (Chia Tiền Nhóm, Settle Up, Tricount, Splitwise).

### Gaps in the library

- [ ] No app-usage file for Splid or the Techcombank group fund (both scored in the scan).
- [ ] No source on bank apps' split-bill requests: which banks, how they work.
- [ ] No Vietnamese source on spreadsheets for trips.
- [ ] No user voices on MoMo Quỹ Nhóm or Zalo "Chia tiền nhóm".
- [ ] Placeholder: a Zalo "Chia tiền nhóm" screenshot taken in the app, names and bank details removed.
- [ ] Placeholder: a Vietnamese trip sheet with made-up data.

### To check hands-on or in interviews (from the competitor scan)

- [ ] Hands-on in Splitwise, Settle Up, Chia Tiền Nhóm and Spliit: log a midnight taxi, split one meal by item, try to hide an expense. Note steps and time.
- [ ] Interview prompt: "On your last trip, did the group collect money upfront? What happened?"
- [ ] Interview prompt: "Tell me about a time you paid for something you didn't want the group to see."

## For maintainers

### How to add a source

1. Public sources only. Never paste participant data or private work material here (see [data rules](../../010_setup/data-rules.md)).
2. One file per source, with the header table: source URL, publisher, date published, date checked, type, reliability, anonymised.
   - How a product or workaround is used: `02-competitors/app-<slug>.md` (one per product; sections Screenshots, How people use it, What users say, Could inform). Scores stay in `02-competitors/competitor-scan.md`.
   - Forum threads and review sets: `03-user-voices/src-<short-slug>.md`.
   - Articles, blogs, surveys: `04-news-and-surveys/src-<short-slug>.md`.
   - Screenshots: only from official sources (store listing, vendor site or guide), saved in `assets/context-library/app-usage/<slug>/NN-short-name.ext`, under 1 MB. Crop or drop anything showing a real person's name, photo, phone, account number or payment QR. Say in the caption that it's a vendor image, not observed use.
3. Takeaways in your own words, at most one short quote. No numbers the source doesn't state.
4. End with "Could inform": which scenario, hard case or context row it relates to.
5. Add a row to the source index and the coverage map, update "What we know so far" if the source adds a lead, and add a line to the enrich log.

### Enrich log

| Date | File | Why |
|---|---|---|
| 2026-12-19 | `product-context.md` | Seed the library with the course's product context |
| 2026-12-19 | `competitor-scan.md` (pointer) | Link the existing competitor scan rather than redo it |
| 2026-12-19 | `src-momo-blog-split-apps.md` | Vietnamese market framing of split-later vs pay-in-first |
| 2026-12-19 | `src-cafef-reunion-bill.md` | Vietnamese social side of even vs by-item splitting |
| 2026-12-19 | `src-tuoitre-office-food-debts.md` | Colleague group: payer's burden of chasing small debts |
| 2026-12-19 | `src-zalo-group-split.md` | Group-chat workaround now has a built-in split; not in competitor scan |
| 2026-12-19 | `src-experian-group-travel-survey.md` | Only survey found on money stress in friend trips (US) |
| 2026-12-19 | `src-ricksteves-forum-non-app-member.md` | Real organiser story; new workaround (taking turns to pay) |
| 2026-12-19 | `src-splitwise-appstore-reviews.md` | Why people drop split apps in family groups |
| 2026-12-19 | `desk-research/ split` | Split into news/ and app-usage/ at the builder's request |
| 2026-12-19 | `app-zalo-chia-tien-nhom.md` | Zalo in-chat split, flow only; no official screenshot available |
| 2026-12-19 | `app-momo-quy-nhom.md` | Fund-first model from MoMo's own guide, with 3 cropped guide screenshots |
| 2026-12-19 | `app-chia-tien-nhom.md` | Only Vietnamese trip-split app with trip screenshots and VN reviews |
| 2026-12-19 | `app-splitwise.md` | Market leader's flow from store screenshots |
| 2026-12-19 | `app-tricount.md` | Recent reviews ask for a "my expenses only" view (privacy angle) |
| 2026-12-19 | `app-settle-up.md` | "Who pays next" matches the taking-turns workaround |
| 2026-12-19 | `app-spliit.md` | No-account link model and its privacy trade-off |
| 2026-12-19 | `app-spreadsheet.md` | Spreadsheets (Sheets, Excel) as the classic way, at the builder's request; no VN source found |
| 2026-12-20 | `README.md` | Restructured for team and head-of-product review: summary, coverage map, gaps vs competitor scan |
| 2026-12-20 | all files | Reorganised into `01-product-context/`, `02-competitors/` (competitor scan moved in from `020_discover/`), `03-user-voices/` and `04-news-and-surveys/` at the builder's request; links updated |
