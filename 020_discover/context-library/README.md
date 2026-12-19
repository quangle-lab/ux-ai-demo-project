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

- **One person ends up keeping the books.** Even when the app supports sharing, the organiser or "treasurer" logs for everyone. ([Rick Steves forum](desk-research/app-usage/src-ricksteves-forum-non-app-member.md), [Splitwise reviews](desk-research/app-usage/src-splitwise-appstore-reviews.md), [Spliit](desk-research/app-usage/app-spliit.md), [Chia Tiền Nhóm](desk-research/app-usage/app-chia-tien-nhom.md), [spreadsheets](desk-research/app-usage/app-spreadsheet.md))
- **Getting everyone to install or sign up is a common reason to drop an app.** Answers seen: join by link with no account (Spliit), a web view (Settle Up), a shared sheet, or pen and paper. ([Rick Steves forum](desk-research/app-usage/src-ricksteves-forum-non-app-member.md), [Splitwise reviews](desk-research/app-usage/src-splitwise-appstore-reviews.md), [Settle Up](desk-research/app-usage/app-settle-up.md), [Spliit](desk-research/app-usage/app-spliit.md))
- **The group chat now has its own split.** Zalo's "Chia tiền nhóm" sends an even-split request per bill inside the chat. It isn't a running trip ledger. ([Zalo news](desk-research/news/src-zalo-group-split.md), [Zalo flow](desk-research/app-usage/app-zalo-chia-tien-nhom.md))
- **Spreadsheets are the classic way.** One person owns the sheet. Sources describe it as hard to use on a phone and with no reminders. No Vietnamese source was found. ([spreadsheets](desk-research/app-usage/app-spreadsheet.md))

### Scenario 1: log a cost in seconds

- Apps keep adding fast with a default ("paid by you, split equally") or by starting from who paid. ([Splitwise](desk-research/app-usage/app-splitwise.md), [Settle Up](desk-research/app-usage/app-settle-up.md))
- A Vietnamese reviewer finds ticking every member for each expense tedious. ([Chia Tiền Nhóm](desk-research/app-usage/app-chia-tien-nhom.md))

### Scenario 2: split a meal by dish

- Splitting by item is rarely offered. Splitwise puts it in the paid Pro plan; Zalo's request is even split only. ([competitor scan](../competitor-scan.md), [Splitwise](desk-research/app-usage/app-splitwise.md), [Zalo flow](desk-research/app-usage/app-zalo-chia-tien-nhom.md))
- Even split versus by item is a social choice as well as a maths one: people stay silent or overpay for fear of looking petty. ([CafeF](desk-research/news/src-cafef-reunion-bill.md))
- In a US survey, splitting fairly when friends have different spending priorities is a top stress point on group trips. ([Experian](desk-research/news/src-experian-group-travel-survey.md))

### Scenario 3: settle in one round

- **Two models:** split later (log who paid, settle at the end) or pay in first (a group fund). MoMo suggests mixing them on trips. ([MoMo blog](desk-research/news/src-momo-blog-split-apps.md), [MoMo Quỹ Nhóm](desk-research/app-usage/app-momo-quy-nhom.md), [competitor scan](../competitor-scan.md))
- **The payer finds chasing small debts awkward.** Built-in reminders are pitched as the fix. ([Tuổi Trẻ](desk-research/news/src-tuoitre-office-food-debts.md), [MoMo Quỹ Nhóm](desk-research/app-usage/app-momo-quy-nhom.md), [Chia Tiền Nhóm](desk-research/app-usage/app-chia-tien-nhom.md), [spreadsheets](desk-research/app-usage/app-spreadsheet.md))
- **Taking turns to pay** is a way to settle without transfers. Settle Up builds it in as "who pays next". ([Rick Steves forum](desk-research/app-usage/src-ricksteves-forum-non-app-member.md), [Settle Up](desk-research/app-usage/app-settle-up.md))

### Scenario 4: see your own share privately

- In most products checked, every member sees every expense or fund transaction. ([competitor scan](../competitor-scan.md), [Splitwise](desk-research/app-usage/app-splitwise.md), [Settle Up](desk-research/app-usage/app-settle-up.md), [Spliit](desk-research/app-usage/app-spliit.md), [MoMo Quỹ Nhóm](desk-research/app-usage/app-momo-quy-nhom.md))
- Tricount reviewers ask for a "my expenses only" view. This is a request, not evidence of a privacy need. ([Tricount](desk-research/app-usage/app-tricount.md))

## Coverage map

Which products and workarounds each part of the library covers. A blank cell is a gap (see [Gaps and to check](#gaps-and-to-check)).

| Product or workaround | Market | Competitor scan (scores) | How it's used (flow, screenshots) | What users say |
|---|---|---|---|---|
| Splitwise | Global (US store) | ✓ | [app-splitwise](desk-research/app-usage/app-splitwise.md) | [US reviews](desk-research/app-usage/src-splitwise-appstore-reviews.md) |
| Tricount | Global (US store) | ✓ | [app-tricount](desk-research/app-usage/app-tricount.md) | US reviews 2026 (in app file); older ones in scan |
| Settle Up | Global (US store) | ✓ | [app-settle-up](desk-research/app-usage/app-settle-up.md) | US reviews 2025–26 (in app file) |
| Spliit | Global (US store) | ✓ | [app-spliit](desk-research/app-usage/app-spliit.md) | 4 US reviews (in app file); GitHub issues in scan |
| Splid | Global | ✓ | | Reviews in scan only |
| Chia Tiền Nhóm | Vietnam | ✓ | [app-chia-tien-nhom](desk-research/app-usage/app-chia-tien-nhom.md) | VN reviews 2026 (in app file) |
| MoMo Quỹ Nhóm | Vietnam | ✓ | [app-momo-quy-nhom](desk-research/app-usage/app-momo-quy-nhom.md) | None found |
| Techcombank group fund | Vietnam | ✓ | | |
| Zalo "Chia tiền nhóm" | Vietnam | | [app-zalo-chia-tien-nhom](desk-research/app-usage/app-zalo-chia-tien-nhom.md) (no screenshot) | None found |
| Other bank split-bill requests | Vietnam | | | Mentioned in [MoMo blog](desk-research/news/src-momo-blog-split-apps.md) and [Tuổi Trẻ](desk-research/news/src-tuoitre-office-food-debts.md), no bank named |
| Spreadsheets | Outside VN | | [app-spreadsheet](desk-research/app-usage/app-spreadsheet.md) | 1 first-person article (in app file) |
| Pen and paper, memory | US | | | [Rick Steves forum](desk-research/app-usage/src-ricksteves-forum-non-app-member.md), [Experian](desk-research/news/src-experian-group-travel-survey.md) |
| Taking turns to pay | US | | Settle Up's "who pays next" | [Rick Steves forum](desk-research/app-usage/src-ricksteves-forum-non-app-member.md) |

Left out of the scan on purpose: Ví Ting (listing last updated February 2025) and ZaloPay (no split feature found).

## Source index

All library files were checked on 2026-12-19. The competitor scan was checked on 2026-12-16. Reliability is copied from each file's header; "features / real use" means the vendor's own material is fair for what the app offers but staged for how people use it.

### Project material and competitors

| File | Type | Origin | Market | Reliability | Good for |
|---|---|---|---|---|---|
| [product-context.md](product-context/product-context.md) | Project's own material | [brief](../../000_project-brief/brief.md), [context](../../000_project-brief/context.md) | n.a. | Hypotheses only | Scenarios, hard cases, starting hypotheses |
| [competitor-scan.md](../competitor-scan.md) | Competitor analysis (kept in `020_discover/`) | Official pages and store listings | VN + global | Marketing pages, not hands-on | Scores on capture, joining, splitting, settling up and privacy for 8 products; direction; complaints |

### How people use apps (`desk-research/app-usage/`)

One file per app with official screenshots and the flow step by step, plus forum threads and review sets. Screenshots live in [`assets/context-library/app-usage/`](../../assets/context-library/app-usage/). They are vendor marketing or guide images, not observed use.

| File | Type | Origin | Market | Reliability | Good for | Anonymised |
|---|---|---|---|---|---|---|
| [app-zalo-chia-tien-nhom.md](desk-research/app-usage/app-zalo-chia-tien-nhom.md) | News description of the flow; no screenshot | [znews.vn](https://znews.vn/nhung-cap-nhat-quan-trong-tren-zalo-trong-thang-2-post1625524.html) | Vietnam | Medium; not checked in app | Zalo in-chat even-split request, step by step. Pairs with the Zalo news file. | n.a. |
| [app-momo-quy-nhom.md](desk-research/app-usage/app-momo-quy-nhom.md) | Vendor guide screenshots (3) + guide | [momo.vn](https://www.momo.vn/tai-chinh/quy-nhom) | Vietnam | Medium flow (2024 images) / low real use | Fund-first flow: create, invite, top up, remind; full visibility | y (account photo and name cropped out) |
| [app-chia-tien-nhom.md](desk-research/app-usage/app-chia-tien-nhom.md) | Store screenshots (4) + VN reviews | [App Store VN](https://apps.apple.com/vn/app/id1665079610) | Vietnam | Medium features / low real use | Vietnamese trip app: per-member balances, payment suggestions, reminders | y (no reviewer names) |
| [app-splitwise.md](desk-research/app-usage/app-splitwise.md) | Store screenshots (5) + listing | [App Store](https://apps.apple.com/us/app/splitwise/id458023433) | Global (US store) | Medium features / low real use | Default equal split, edit history, record a payment; itemising is paid. Pairs with the Splitwise reviews file. | y (no reviewer names) |
| [app-tricount.md](desk-research/app-usage/app-tricount.md) | Store screenshots (4) + US reviews | [App Store](https://apps.apple.com/us/app/tricount/id349866256) | Global (US store) | Medium features / low real use | Weights per person, multi-currency; users ask for a "my expenses" view | y (no reviewer names) |
| [app-settle-up.md](desk-research/app-usage/app-settle-up.md) | Store screenshots (5) + US reviews | [App Store](https://apps.apple.com/app/id737534985) | Global (US store) | Medium features / low real use | "Who pays next" (taking turns), minimise debts, paid receipts | y (no reviewer names) |
| [app-spliit.md](desk-research/app-usage/app-spliit.md) | Store screenshots (4) + US reviews | [App Store](https://apps.apple.com/app/id6737742507) | Global (US store) | Medium features / low real use (4 reviews) | No-account link groups; anyone with the link can edit | y (no reviewer names) |
| [app-spreadsheet.md](desk-research/app-usage/app-spreadsheet.md) | Add-on listing screenshots (2) + how-to + first-person article | [Workspace Marketplace](https://workspace.google.com/marketplace/app/splitsheet/704628576470), [chandoo.org](https://chandoo.org/wp/how-to-sharing-trip-expenses-using-excel), [androidauthority.com](https://www.androidauthority.com/excel-sheets-vs-splitwise-3493094/) | Outside VN | Low–medium | The classic way: one person's sheet, row per expense, formulas; hard on a phone | y (profile photo and URL cropped; author name not used) |
| [src-ricksteves-forum-non-app-member.md](desk-research/app-usage/src-ricksteves-forum-non-app-member.md) | Forum thread | [community.ricksteves.com](https://community.ricksteves.com/travel-forum/tech-tips/recommendations-for-expense-sharing-apps-but-there-s-a-catch) | US/EU travel | Low | Members who won't install an app; taking turns to pay | y (usernames removed) |
| [src-splitwise-appstore-reviews.md](desk-research/app-usage/src-splitwise-appstore-reviews.md) | App store reviews | [apps.apple.com](https://apps.apple.com/us/app/splitwise/id458023433) | US | Low (few reviews, one from 2018) | Family bookkeeper; sign-up friction; itemising | y (handles removed) |

### News, blogs and surveys (`desk-research/news/`)

| File | Type | Origin | Market | Reliability | Good for | Anonymised |
|---|---|---|---|---|---|---|
| [src-momo-blog-split-apps.md](desk-research/news/src-momo-blog-split-apps.md) | Vendor blog | [momo.vn](https://www.momo.vn/tai-chinh/blog/app-chia-tien-5307) | Vietnam | Low–medium (favours MoMo) | Pay-in-first vs split-later framing, deposit risk | n.a. |
| [src-cafef-reunion-bill.md](desk-research/news/src-cafef-reunion-bill.md) | Lifestyle article | [cafef.vn](https://cafef.vn/vi-sao-bay-gio-nhieu-nguoi-di-hop-lop-lai-chia-hoa-don-rach-roi-188261019085955528.chn) | Vietnam | Low (opinion, no data) | Even split vs by-item as a social choice; fear of looking petty | y (author omitted) |
| [src-tuoitre-office-food-debts.md](desk-research/news/src-tuoitre-office-food-debts.md) | Reader column | [tuoitre.vn](https://tuoitre.vn/dat-do-an-gium-ca-phong-toi-met-moi-vi-sau-do-phai-di-doi-no-nhung-khoan-vat-vai-chuc-ngan-10026111520333159.htm) | Vietnam | Low–medium (one person's account) | Colleague payer chasing small debts; reminders | y (author removed) |
| [src-zalo-group-split.md](desk-research/news/src-zalo-group-split.md) | Product-update news | [znews.vn](https://znews.vn/nhung-cap-nhat-quan-trong-tren-zalo-trong-thang-2-post1625524.html) | Vietnam | Medium; not checked in app | Zalo's in-chat even-split request. Pairs with the Zalo app-usage file. | n.a. |
| [src-experian-group-travel-survey.md](desk-research/news/src-experian-group-travel-survey.md) | Commissioned survey | [experian.com](https://www.experian.com/blogs/ask-experian/survey-financial-stress-of-traveling-with-friends/) | US | Medium-low (US sample, method partly shown) | Size of money stress on friend trips; age and tracking habits | n.a. |

No PRD, past research, reviews or tickets exist for this project yet. Add them under "Project material", one file each, if any turn up.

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
   - Articles, blogs, surveys: `desk-research/news/src-<short-slug>.md`.
   - How an app is used: `desk-research/app-usage/app-<slug>.md` (one per app; sections Screenshots, How people use it, What users say, Could inform). Forum threads and review sets about using apps: `desk-research/app-usage/src-<short-slug>.md`.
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
