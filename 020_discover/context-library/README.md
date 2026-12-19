---
date_checked: 2026-12-19
author: Claude (AI agent)
---

# Context library

Everything we know about the problem space before and outside our own interviews: the course's product context and public sources. One file per source, each with where it came from and when it was checked.

**Library files are context, not evidence.** They can suggest assumptions, research questions and interview prompts. They can't mark an assumption *Supported*: only participant (`P01`…) and test (`T01`…) notes can.

## Project documents

No PRD, past research, reviews or tickets exist for this project yet. The product context is enough for now. Add them here, one file each, if any turn up.

## Index

Three groups:

- `product-context/`: the project's own material.
- `desk-research/news/`: articles, blogs and surveys about how people split money.
- `desk-research/app-usage/`: how people use existing apps: one file per app with official screenshots and the flow step by step, plus user voices (reviews, forums). Screenshots live in [`assets/context-library/app-usage/`](../../assets/context-library/app-usage/). They are vendor marketing or guide images, not observed use.

The competitor scan stays at [`020_discover/competitor-scan.md`](../competitor-scan.md); the app-usage files add the "how", the scan keeps the scores.

### Product context

| File | Source type | Origin | Date checked | Good for | Anonymised |
|---|---|---|---|---|---|
| [product-context.md](product-context/product-context.md) | Project's own material | [brief](../../000_project-brief/brief.md), [context](../../000_project-brief/context.md) | 2026-12-19 | Scenarios, hard cases, starting hypotheses | n.a. |
| [competitor-scan.md](../competitor-scan.md) | Competitor analysis (existing file, not duplicated) | Official pages and store listings | 2026-12-16 | Features, gaps, privacy models of 8 products | n.a. |

### Desk research — news

| File | Source type | Origin | Date checked | Good for | Anonymised |
|---|---|---|---|---|---|
| [src-momo-blog-split-apps.md](desk-research/news/src-momo-blog-split-apps.md) | Vendor blog (VN) | [momo.vn](https://www.momo.vn/tai-chinh/blog/app-chia-tien-5307) | 2026-12-19 | Pay-in-first vs split-later framing in Vietnam, deposit risk | n.a. |
| [src-cafef-reunion-bill.md](desk-research/news/src-cafef-reunion-bill.md) | Lifestyle article (VN) | [cafef.vn](https://cafef.vn/vi-sao-bay-gio-nhieu-nguoi-di-hop-lop-lai-chia-hoa-don-rach-roi-188261019085955528.chn) | 2026-12-19 | Even split vs by-item as a social choice; fear of looking petty | y (author omitted) |
| [src-tuoitre-office-food-debts.md](desk-research/news/src-tuoitre-office-food-debts.md) | Reader column (VN) | [tuoitre.vn](https://tuoitre.vn/dat-do-an-gium-ca-phong-toi-met-moi-vi-sau-do-phai-di-doi-no-nhung-khoan-vat-vai-chuc-ngan-10026111520333159.htm) | 2026-12-19 | Colleague payer chasing small debts; reminders | y (author removed) |
| [src-zalo-group-split.md](desk-research/news/src-zalo-group-split.md) | Product-update news (VN) | [znews.vn](https://znews.vn/nhung-cap-nhat-quan-trong-tren-zalo-trong-thang-2-post1625524.html) | 2026-12-19 | Zalo's in-chat even-split request; enriches competitor scan | n.a. |
| [src-experian-group-travel-survey.md](desk-research/news/src-experian-group-travel-survey.md) | Commissioned survey (US) | [experian.com](https://www.experian.com/blogs/ask-experian/survey-financial-stress-of-traveling-with-friends/) | 2026-12-19 | Size of money stress on friend trips; age and tracking habits | n.a. |

### Desk research — app usage

| File | Source type | Origin | Date checked | Good for | Anonymised |
|---|---|---|---|---|---|
| [app-zalo-chia-tien-nhom.md](desk-research/app-usage/app-zalo-chia-tien-nhom.md) | News description of the flow; no screenshot | [znews.vn](https://znews.vn/nhung-cap-nhat-quan-trong-tren-zalo-trong-thang-2-post1625524.html) | 2026-12-19 | Zalo in-chat even-split request, step by step | n.a. |
| [app-momo-quy-nhom.md](desk-research/app-usage/app-momo-quy-nhom.md) | Vendor guide screenshots (3) + guide | [momo.vn](https://www.momo.vn/tai-chinh/quy-nhom) | 2026-12-19 | Fund-first flow: create, invite, top up, remind; full visibility | y (account photo and name cropped out) |
| [app-chia-tien-nhom.md](desk-research/app-usage/app-chia-tien-nhom.md) | Store screenshots (4) + VN reviews | [App Store VN](https://apps.apple.com/vn/app/id1665079610) | 2026-12-19 | Vietnamese trip app: per-member balances, payment suggestions, reminders | y (no reviewer names) |
| [app-splitwise.md](desk-research/app-usage/app-splitwise.md) | Store screenshots (5) + listing | [App Store](https://apps.apple.com/us/app/splitwise/id458023433) | 2026-12-19 | Default equal split, edit history, record a payment; itemising is paid | y (no reviewer names) |
| [app-tricount.md](desk-research/app-usage/app-tricount.md) | Store screenshots (4) + US reviews | [App Store](https://apps.apple.com/us/app/tricount/id349866256) | 2026-12-19 | Weights per person, multi-currency; users ask for a "my expenses" view | y (no reviewer names) |
| [app-settle-up.md](desk-research/app-usage/app-settle-up.md) | Store screenshots (5) + US reviews | [App Store](https://apps.apple.com/app/id737534985) | 2026-12-19 | "Who pays next" (taking turns), minimise debts, paid receipts | y (no reviewer names) |
| [app-spliit.md](desk-research/app-usage/app-spliit.md) | Store screenshots (4) + US reviews | [App Store](https://apps.apple.com/app/id6737742507) | 2026-12-19 | No-account link groups; anyone with the link can edit | y (no reviewer names) |
| [app-spreadsheet.md](desk-research/app-usage/app-spreadsheet.md) | Add-on listing screenshots (2) + how-to + first-person article | [Workspace Marketplace](https://workspace.google.com/marketplace/app/splitsheet/704628576470), [chandoo.org](https://chandoo.org/wp/how-to-sharing-trip-expenses-using-excel), [androidauthority.com](https://www.androidauthority.com/excel-sheets-vs-splitwise-3493094/) | 2026-12-19 | The classic way: one person's sheet, row per expense, formulas; hard on a phone | y (profile photo and URL cropped; author name not used) |
| [src-ricksteves-forum-non-app-member.md](desk-research/app-usage/src-ricksteves-forum-non-app-member.md) | Forum thread (US/EU travel) | [community.ricksteves.com](https://community.ricksteves.com/travel-forum/tech-tips/recommendations-for-expense-sharing-apps-but-there-s-a-catch) | 2026-12-19 | Members who won't install an app; taking turns to pay | y (usernames removed) |
| [src-splitwise-appstore-reviews.md](desk-research/app-usage/src-splitwise-appstore-reviews.md) | App store reviews | [apps.apple.com](https://apps.apple.com/us/app/splitwise/id458023433) | 2026-12-19 | Family bookkeeper; sign-up friction; itemising | y (handles removed) |

## How to add a source

1. Public sources only. Never paste participant data or private work material here (see [data rules](../../010_setup/data-rules.md)).
2. One file per source, with the header table: source URL, publisher, date published, date checked, type, reliability, anonymised.
   - Articles, blogs, surveys: `desk-research/news/src-<short-slug>.md`.
   - How an app is used: `desk-research/app-usage/app-<slug>.md` (one per app; sections Screenshots, How people use it, What users say, Could inform). Forum threads and review sets about using apps: `desk-research/app-usage/src-<short-slug>.md`.
   - Screenshots: only from official sources (store listing, vendor site or guide), saved in `assets/context-library/app-usage/<slug>/NN-short-name.ext`, under 1 MB. Crop or drop anything showing a real person's name, photo, phone, account number or payment QR. Say in the caption that it's a vendor image, not observed use.
3. Takeaways in your own words, at most one short quote. No numbers the source doesn't state.
4. End with "Could inform": which scenario, hard case or context row it relates to.
5. Add a row to the index and a line to the enrich log.

## Enrich log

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
