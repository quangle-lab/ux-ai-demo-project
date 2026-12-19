---
date_checked: 2026-12-19
author: Claude (AI agent)
---

# Spreadsheets (Google Sheets, Excel): how people use them

| | |
|---|---|
| App | Google Sheets and Microsoft Excel, used as a do-it-yourself trip ledger (the "classic" way) |
| Publisher | Google, Microsoft. Screenshots are from two third-party Sheets add-ons listed on Google's Workspace Marketplace |
| Platforms | Desktop browser and apps; mobile apps |
| Sources | [SplitSheet add-on listing](https://workspace.google.com/marketplace/app/splitsheet/704628576470), [SplitExpense add-on listing](https://workspace.google.com/marketplace/app/splitexpense/485818569615), [Chandoo.org: sharing trip expenses using Excel](https://chandoo.org/wp/how-to-sharing-trip-expenses-using-excel) (2008), [Android Authority: Excel/Sheets vs Splitwise](https://www.androidauthority.com/excel-sheets-vs-splitwise-3493094/) (2024-11-03), [Microsoft Create: Travel expense tracker](https://create.microsoft.com/en-us/template/travel-expense-tracker-1018fd5d-0e30-489e-b127-295e6268a30a) |
| Date checked | 2026-12-19 |
| Type | Marketplace listing screenshots + public how-to and first-person article; not hands-on |
| Reliability | Low–medium. A plain sheet has no vendor to describe it, so the setup below comes from one how-to and one first-person article (both outside Vietnam), plus two add-on listings. How Vietnamese groups build and share their sheets is not covered by any source found. |
| Anonymised | Yes. The article author's name is not used. Names in screenshots are the add-on developers' demo data; a profile photo and a document URL were cropped out of screenshot 2. |

## Screenshots

Neither Google's nor Microsoft's own template galleries showed an official image of a sheet that splits trip costs between people: Google's gallery needs a sign-in, and Microsoft's "Travel expense tracker" is a reimbursement log with no payer or split columns (its preview loads only in the browser). The two images below come from Sheets add-ons' listings on Google's Workspace Marketplace. They show the same row-per-expense layout a hand-made sheet uses, plus what the add-on calculates. They are the developers' marketing images, not observed use.

| |
|---|
| ![SplitSheet: one row per expense with payer and tick boxes per person, settlement summary on the right](../../../../assets/context-library/app-usage/spreadsheet/01-splitsheet-row-per-expense.png) |
| 1. SplitSheet add-on in Google Sheets: one row per expense (date, expense, amount, paid by, category), a tick box per person for who shares it, a per-person share column, a "Settled directly" box, and a settlement summary (who pays whom, total paid per person). |
| ![SplitExpense: balance table per person, then one block of rows per payer](../../../../assets/context-library/app-usage/spreadsheet/02-splitexpense-balances-per-payer.png) |
| 2. SplitExpense add-on: a summary table (name, symbol, dates present, used, paid, balance in red if owed), then one block of rows per payer (item, price, users, price per person, date). "Users" are letters, `*` for the whole group; two people have a date to show they joined late. Cropped to remove the account photo and document URL. |

**Placeholder for the builder:** add a screenshot of your own (or a participant's, with permission and blurred) trip sheet with made-up data, to show a real Vietnamese example.

## How people use it

From the how-to, the first-person article and the add-on listings:

1. **One person sets it up.** The Chandoo author built a shared sheet after a trip because no template existed; the Android Authority author kept spreadsheets "for years" for holidays with friends and family. In both, one person owns the sheet.
2. **One row per expense:** date, what it was, amount, who paid. Columns or tick boxes mark who shares it; a way to exclude someone from a line is built by hand (Chandoo allows up to four exclusions per line).
3. **Formulas per person:** how much they paid (`SUMIF` over the payer column), their share, and the difference. The share formula gets complicated once people are excluded from some lines (Chandoo).
4. **Sharing:** the sheet is shared so others can view or add (Chandoo shared it on Google Docs; SplitExpense says everyone can add what they paid). Whether groups share the link in the group chat, and whether members actually add rows, is **to check in interviews**.
5. **Settling:** the sheet shows each person's balance. Turning balances into the fewest transfers is not built in; add-ons like SplitSheet add a "who pays who" list with the fewest payments. Transfers happen outside the sheet (bank or e-wallet).
6. **Hard cases people handle by hand:** someone present only part of the trip (SplitExpense uses date ranges), unequal shares (SplitExpense writes "MMT" for 2/3 and 1/3), and settling two people outside the group (SplitSheet's "Settled directly" box).

What the sources say spreadsheets don't do well:
- **Hard on a phone:** the Android Authority author found the mobile spreadsheet app a nightmare while travelling and wanted something usable on the go.
- **Formulas are hard:** the same author struggled with complicated formulas, and with getting everyone to add and update data.
- **No reminders:** the same author names the awkwardness of repeatedly pointing out unpaid dues; a sheet doesn't remind anyone.
- **By-dish splitting, privacy (everyone with the link sees every row) and offline use:** not stated by any source found. To check in interviews.

## What users say

- The Android Authority author (8 friends, a trip abroad) moved from Excel/Sheets to Splitwise for the phone, the automatic balances and the reminders, then noted Splitwise only works if everyone installs it. That's the same trade-off as in the [Rick Steves thread](src-ricksteves-forum-non-app-member.md), where one reply suggests pen and paper for a 4-person trip.
- No Vietnamese forum post or guide on a trip-splitting sheet could be found or opened. Searches for "file excel chia tiền du lịch" and "chia tiền google sheet" returned only general Excel guides, a trip-itinerary template and the add-ons above.

## Could inform

- [Context §2](../../../../000_project-brief/context.md), row "Ghi chú hoặc bảng tính của một người": sources agree one person builds and keeps the sheet; whether others ever add rows is open.
- Scenario 1 (log in seconds on the go): spreadsheets are described as painful on a phone. [A12](../../../assumptions.md) (one person logs everything).
- Scenario 3 (settle in one round): balances are easy, the fewest-transfers list is not. [A16](../../../assumptions.md).
- Scenario 3: the payer's burden of chasing people.
- Members who won't install an app: a shared sheet needs no new app. [A11](../../../assumptions.md).
- Hard case "vắng một phần chuyến": handled by hand with date ranges. [A17](../../../assumptions.md).
- Interview prompt idea (past event): "On your last trip, did anyone keep a sheet? Who made it, who added rows, and when did they stop?"
