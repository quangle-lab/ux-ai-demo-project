---
date_checked: 2026-12-16
author: Claude (AI agent)
---

# Competitor scan

Checked on 2026-12-16 from official pages and store listings. No app was used hands-on, so there are no step counts or timings.

This is market context, not evidence. It can suggest assumptions and interview questions, but it can't mark an assumption *Supported*. Only P and T notes can.

## Scorecard

2 = strong, 1 = partial, 0 = weak, ? = not stated on the pages read. Scoring rules are in the `competitor-scan` skill. "Not stated" doesn't prove a feature is missing. Scores are a judgment from marketing pages, to be revised after hands-on checks.

| Product | Capture | Joining | Splitting | Settling up | Privacy |
|---|---|---|---|---|---|
| [Splitwise](https://apps.apple.com/app/splitwise/id458023433) | **1**: works offline; receipt scan is [Pro only](https://www.splitwise.com/pro) | **?**: implies members log in | **2**: %, shares, exact amounts; by item is Pro | **1**: simplifies debts; built-in payment only in the US and India | **?** |
| [Tricount](https://apps.apple.com/us/app/tricount/id349866256) | **1**: [offline, no daily cap](https://tricount.com/update); no scan mentioned | **1**: invite link; login needed in some cases | **1**: custom shares; by item not stated | **1**: suggested repayments, payment requests | **?** |
| [Settle Up](https://apps.apple.com/app/id737534985) | **1**: offline; receipt photos are Premium | **2**: link or QR; balances viewable in a browser | **1**: weights, several payers; by item not stated | **1**: fewest transfers, automatic reminders | **0**: [every member sees all expenses](https://settleup.io/); no exception mentioned |
| [Chia Tiền Nhóm](https://apps.apple.com/vn/app/id1665079610) | **1**: AI bill recognition; offline not stated | **1**: QR; account needs not stated | **1**: automatic split; by item not stated | **1**: payment suggestions, quick debt reminder | **?** |
| [MoMo Quỹ Nhóm](https://www.momo.vn/quy-nhom) | **1**: spending from the fund shows in real time | **1**: [MoMo's blog](https://www.momo.vn/tai-chinh/blog/app-chia-tien-5307) says non-users can contribute; not confirmed on the product page | **?** | **1**: contribution reminders; no debt netting stated | **1**: [public or private fund](https://www.momo.vn/hoi-dap/ai-co-the-xem-va-tham-gia-quy-nhom), but members see all transactions |
| [Techcombank group fund](https://techcombank.com/lp/friend-banking) | **1**: owner records expenses | **0**: members need a Techcombank account | **?** | **1**: owner sends a message or QR to collect | **0**: members see fund transactions; no exception mentioned |
| [Splid](https://splid.app/english) | **1**: [works offline](https://apps.apple.com/vn/app/id991473495); no scan mentioned | **1**: no sign-up, join by code; app install seems needed | **1**: [unequal splits](https://apps.apple.com/app/id991473495); by item not stated | **1**: fewest payments; payment and reminders not stated | **0** (doubtful): [members can view and edit shared expenses](https://splid.app/english/privacypolicy); no exception mentioned |
| [Spliit](https://spliit.app) | **1**: free receipt scan; adding offline not shown | **2**: [no account](https://spliit.app/blog/why-spliit-doesnt-ask-you-to-create-an-account), opens in a browser by link | **1**: [evenly, shares, %, amount](https://github.com/spliit-app/spliit-ios/blob/main/ROADMAP.md); by item not listed | **1**: fewer transfers; no payment or notifications | **0**: [anyone with the link can read and change the group](https://spliit.app/privacy-policy); no exception mentioned |

Left out: [Ví Ting](https://apps.apple.com/us/app/id1534262919) (listing last updated February 2025) and ZaloPay (no split feature found in search). Not covered: other banks, group chat, spreadsheets and memory.

## Patterns

1. **Two models.** Split apps: pay now, settle later. MoMo and Techcombank: pool money first, then spend.
2. **Splitting and paying are rarely joined up for Vietnam.** Splitwise's built-in payments don't cover Vietnam. The MoMo and Techcombank pages describe a shared fund, not splitting a bill.
3. **Splitting by item is rarely promised.** Only Splitwise clearly states it, in Pro.
4. **Joining without installing already exists.** Settle Up shows balances in a browser. Spliit lets anyone with the link see and edit the group there, with no account.
5. **Possible gap: hiding personal spending from the group.** None of the eight describes it (brief, scenario 4). On four of them, the pages say members see the shared expenses or transactions and mention no exception. To confirm inside the apps.

## Direction

- **Chia Tiền Nhóm** (shipped): late-October release added AI bill recognition, multiple currencies and smart split suggestions.
- **Tricount** (shipped): easier joining, showing what friends outside the app owe, importing Splitwise groups.
- **Splitwise:** release notes say only "fixes and improvements".
- **Spliit** (shipped): iPhone app rewritten (September 2026), spending stats, settling in another currency. Offline reading is a candidate on its iPhone roadmap, not a commitment.
- **Splid** (inferred): mostly maintenance and visual updates.

## Complaints

Only a few reviews were visible, so this is not a sample.

- Splitwise: one reviewer dislikes the daily limit on free accounts. The official pages don't state the number.
- Tricount: one reviewer lost a week of trip data after an update in 2024. Another misses an export or summary (2025).
- Splid: one reviewer wants a web version (2025). Another wants a notice when someone deletes a transaction (2024).
- Spliit (GitHub issues, not reviews): requests to [work offline](https://github.com/spliit-app/spliit/issues/79) and to copy the final balance as text for a chat.

## To check next

- [ ] Hands-on in Splitwise, Settle Up, Chia Tiền Nhóm and Spliit: log a midnight taxi, split one meal by item, try to hide an expense. Note steps and time.
- [ ] Interview prompt: "On your last trip, did the group collect money upfront? What happened?"
- [ ] Interview prompt: "Tell me about a time you paid for something you didn't want the group to see."
