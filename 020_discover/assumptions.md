---
type: assumptions-map
title: Assumption map
stage: Discover
status: draft
summary: What the project brief takes for granted, sorted into user, problem, solution and business assumptions, with evidence from desk research and proposed scores waiting for the builder to correct.
takeaways:
  - "The brief and the context disagree on who fronts money: everyone a little, or one or two people (A01)."
  - "Scenario 1 depends on who logs costs: the payer in seconds (A20) or one bookkeeper (A12). Desk research leans towards one bookkeeper."
  - "Privacy (A08) and lost chat messages (A13) are important but have no evidence at all."
date_checked: 2026-12-19
author: Claude (AI agent)
---

## Scope

This map decides what to research next. Each assumption starts with the [project brief](../000_project-brief/brief.md) or [context](../000_project-brief/context.md) in its own words, quoted as written. "We believe that..." turns it into a statement an interview could prove wrong.

IDs A01–A18 are kept from the first draft because library files link to them. A19–A26 are new rows from breaking the brief line by line.

**The scores are proposed by Claude and wait for the builder to correct them.**

**Importance**, if the assumption is wrong:

- **5**: the idea fails.
- **4**: a main part of the solution changes.
- **3**: one design choice changes.

**Evidence**, how much backs the assumption:

- **1**: nobody has checked. Chưa có nguồn.
- **2**: desk research only: one source, sources that point both ways, or only what products offer.
- **3**: desk research agrees across several reported or measured sources, but none are our users.
- **4**: our own interviews or tests (`P01`…, `T01`…) point the same way.
- **5**: several of our participants, including what they actually did, not only what they said.

Desk research stops at 3. It comes from what other products, writers and reviewers published in the [context library](demo-project/020_discover/021_context-library/README.md) and the [competitor scan](competitor-scan.md), and we don't know how they reached their conclusions: a feature another company built may be its own untested bet. Nothing here is above 3 yet, because the `P01`/`T01` notes are still empty.

**How to test** is the proposed way to check each assumption with our own users or products:

- **Interview**: about the last real trip, not opinions. Can include reviewing a chat or sheet the participant agrees to show.
- **Survey**: to see how common something is, once interviews show what to ask.
- **Competitor analysis**: trying an app hands-on, beyond the published pages in the competitor scan.
- **Concept test**: showing a rough idea and watching how people react to it.
- **Usability test**: watching people use a prototype to do a task.

**Source of evidence** tags each source by what it shows:

- **Offered**: a product built or marketed it. Shows what that company bets on, not that users want it.
- **Reported**: one person's account in an article, review or forum. Shows it happened to someone, not how common it is.
- **Measured**: a survey with a stated sample. Shows numbers for that sample, not Vietnam or our target group unless the sample says so.
- **P01**, **T01**…: our own interviews and tests, added after evidence matching.

## Break the brief

Each line of the brief, and what has to be true for it to hold.

| The brief says | What it takes for granted | IDs |
|---|---|---|
| "mỗi người ứng tiền một ít cho ăn uống, xe, phòng nghỉ và vé" | Several people front money during a trip. The context says instead that "thường chỉ một đến hai người trả tiền". The two don't match. | A01 |
| "hiếm khi ai ghi lại" | Costs aren't written down as they happen. | A02, A13 |
| "mất nhiều thời gian và dễ gây bất đồng" | Settling at the end is slow and causes disagreement. | A03 |
| "giữ được không khí của chuyến đi" | Money trouble hurts the mood or the relationships. | A19 |
| Scenario 1: "ứng tiền taxi lúc nửa đêm… ghi khoản đó trong vài giây để không quên" | The person who paid would log it themself, right away, if it took only seconds. Forgetting is the cause of lost costs. | A20, A04 |
| Scenarios 2–3: "người giữ sổ" | Each group has one bookkeeper who does the logging and the maths. | A12 |
| Scenario 2: "chia đúng theo món" | Groups want to split meals by dish. | A06 |
| Scenario 3: "chuyển tiền một lần là xong… không phải nhắn tin qua lại nhiều vòng" | Settling today takes many rounds of messages. People want one round of transfers. | A21, A16 |
| Scenario 4: "không muốn cả nhóm thấy toàn bộ chi tiêu của mình… xem được phần của mình" | Some members want to hide their spending. Members want to see their own share. | A08, A22 |
| "đơn giản, dễ dùng khi đang đi" | Logging happens on a phone, during the trip. | A20 |
| "bạn bè, đồng nghiệp hoặc gia đình" (context §1: "châm chước", "muốn rõ ràng", "không muốn tính toán") | Group types handle money differently. | A09, A10 |
| Context §1: shared by all, by participant, by dish | Trip costs fall into kinds that groups split differently. | A23 |
| Context §2: chat, notes or spreadsheet, memory, split apps, bank or e-wallet | Today's workarounds fail in the ways the table lists. | A11, A13, A14, A24 |
| Context §3: hard cases | Each hard case happens often enough to matter. | A04, A17, A18, A25, A26 |

## Assumptions

### User

What we assume users do today: their actions and habits.

| #   | Quote                                                                                                                                                            | Quoted from                                                                           | We believe that...                                                                                            | Importance | Evidence | Source of evidence                                                                                                                                                                                                                                                                                                  | How to test                                                                                     |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| A01 | "mỗi người ứng tiền một ít cho ăn uống, xe, phòng nghỉ và vé" (brief) · "Thường chỉ một đến hai người trả tiền tại quầy, những người còn lại trả sau." (context) | [brief](../000_project-brief/brief.md); [context](../000_project-brief/context.md) §1 | One or two people pay for most shared costs and are paid back later (context), not everyone a little (brief). | 5          | 2        | **Reported**: [Rick Steves](src-ricksteves-forum-non-app-member.md): the organiser prepays for a 4-person trip. **Offered**: [MoMo blog](src-momo-blog-split-apps.md): MoMo's example of the homestay booker fronting the deposit.       | Interview: who paid for what on the last trip. Survey to see how common.                        |
| A02 | "hiếm khi ai ghi lại"                                                                                                                                            | [brief](../000_project-brief/brief.md)                                                | Most groups don't write costs down as they happen.                                                            | 5          | 2        | **Measured**: [Experian](src-experian-group-travel-survey.md): Gen X and boomers are more apt to keep a mental note (US sample). **Reported**: [Spreadsheet](app-spreadsheet.md): one author built a sheet only after the trip.          | Interview: when and where each cost was first written down; ask to see the note, chat or sheet. |
| A09 | "Bạn bè thân có thể châm chước vài chục nghìn. Đồng nghiệp thì thường muốn rõ ràng."                                                                             | [context](../000_project-brief/context.md) §1                                         | Close friends let a few tens of thousands of đồng slide, while colleagues want things clear.                  | 4          | 2        | **Reported**: [CafeF](src-cafef-reunion-bill.md): tolerance may depend on life stage and money gaps, not closeness (opinion piece). **Reported**: [Rick Steves](src-ricksteves-forum-non-app-member.md): friends call it "close enough". | Interview people from friend and colleague trips. Survey to compare group types.                |
| A10 | "Gia đình lại có thể có người trả giúp cả nhóm và không muốn tính toán."                                                                                         | [context](../000_project-brief/context.md) §1                                         | In family trips one person pays for everyone and doesn't want to keep count.                                  | 3          | 2        | **Reported**: [Splitwise reviews](src-splitwise-appstore-reviews.md): a family bookkeeper of 14 *does* want to keep count, but relatives won't join. Points the other way.                                                                                                  | Interview someone from a recent family trip.                                                    |
| A23 | "Khoản chung, cả nhóm cùng dùng" · "Khoản chia theo người tham gia" · "Khoản chia theo món"                                                                      | [context](../000_project-brief/context.md) §1                                         | Groups split shared costs, per-participant costs and meals in different ways.                                 | 3          | 2        | **Offered**: [Settle Up](app-settle-up.md) ("for whom") and spreadsheet add-ons in [Spreadsheet](app-spreadsheet.md) (excluding people per line) are built for per-participant splits.                                              | Interview: walk through the last trip's costs and how each was split.                           |
| A24 | "Đỡ phiền khi chuyến đi nhỏ" · "Nhóm nhỏ đến mức nào thì cách này còn ổn?"                                                                                       | [context](../000_project-brief/context.md) §2                                         | Small groups settle from memory without trouble; how small is still open.                                     | 3          | 2        | **Reported**: [Rick Steves](src-ricksteves-forum-non-app-member.md): one reply says pen and paper is easier for 4 people.                                                                                                                                                   | Interview. Survey: group size against how they settled.                                         |

### Problem

The problems we assume users have.

| #   | Quote                                                                                         | Quoted from                                                                              | We believe that...                                                                                        | Importance | Evidence | Source of evidence                                                                                                                                                                                                                                                                                                                                                                                | How to test                                                                                       |
| --- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ---------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| A03 | "việc tính xem ai đã trả gì và ai còn nợ ai thường mất nhiều thời gian và dễ gây bất đồng"    | [brief](../000_project-brief/brief.md)                                                   | Working out who owes whom at the end of a trip takes noticeable time and causes disagreement.             | 5          | 2        | **Measured**: [Experian](src-experian-group-travel-survey.md): over half of Gen Z and millennials report a money disagreement on a trip (US sample).                                                                                                                                                                                                           | Interview: how the group worked out who owed whom and how long it took. Survey to see how common. |
| A19 | "giữ được không khí của chuyến đi"                                                            | [brief](../000_project-brief/brief.md)                                                   | Money trouble on a trip hurts the mood or the friendship.                                                 | 4          | 3        | **Measured**: [Experian](src-experian-group-travel-survey.md): 1 in 5 Gen Z and millennials ended a friendship over money (US sample). **Reported**: [CafeF](src-cafef-reunion-bill.md): resentment builds over repeated gatherings.                                                                                        | Interview: any money moment that changed the mood.                                                |
| A04 | "Một người trả lẻ tẻ cả chuyến, khó nhớ hết, nên cuối chuyến rất dễ bị bỏ sót."               | [context](../000_project-brief/context.md) §3                                            | Small, scattered payments one person makes across the trip are easy to miss by the end.                   | 4          | 2        | **Reported**: [Tuổi Trẻ](src-tuoitre-office-food-debts.md): small sums add up for one payer (office orders, not a trip).                                                                                                                                                                                                                                       | Interview plus review of their chat or sheet: which costs were missed.                            |
| A21 | "để nhóm không phải nhắn tin qua lại nhiều vòng."                                             | [brief](../000_project-brief/brief.md), scenario 3                                       | Settling up today takes several rounds of messages and reminders.                                         | 4          | 3        | **Reported**: [Tuổi Trẻ](src-tuoitre-office-food-debts.md): one or two people stay silent and need reminding (office). **Reported**: [Spreadsheet](app-spreadsheet.md): one author found pointing out unpaid money awkward.                                                                                            | Interview plus review of the settling messages, if they agree to show them.                       |
| A08 | "Khi một người không muốn cả nhóm thấy toàn bộ chi tiêu của mình"                             | [brief](../000_project-brief/brief.md), scenario 4                                       | Some members don't want the group to see all of their spending.                                           | 4          | 1        | **Offered**: no product in the [competitor scan](competitor-scan.md) or app-usage files offers hiding personal spending; all show every expense to every member. That shows what others chose not to build, not whether users need it. No evidence on the need itself.                                                                                                                            | Interview: a cost they would rather the group hadn't seen. Concept test of a private view.        |
| A13 | "Tin trôi mất, khó cộng lại cuối chuyến"                                                      | [context](../000_project-brief/context.md) §2                                            | Costs posted in the group chat get lost, so the bookkeeper struggles to add them up at the end.           | 4          | 1        | chưa có nguồn. **Offered**: [Zalo](app-zalo-chia-tien-nhom.md) added a split request inside the chat, but nothing says how people log costs there.                                                                                                                                                                                                        | Interview plus review of the group chat, if they agree: how costs were found at the end.          |
| A17 | "Một người đến muộn hoặc về sớm. Họ không nên trả toàn bộ tiền phòng đêm họ không ở."         | [context](../000_project-brief/context.md) §3                                            | Someone present for only part of the trip causes disputes over shared costs like rooms.                   | 3          | 2        | **Offered**: [MoMo blog](src-momo-blog-split-apps.md): MoMo's example of the deposit payer stuck when someone drops out. **Offered**: add-ons in [Spreadsheet](app-spreadsheet.md) handle it with date ranges.                                                                                                         | Interview: anyone who joined late or left early, and how rooms were split.                        |
| A18 | "Chuyến đi nước ngoài có khoản trả bằng ngoại tệ, tỷ giá mỗi ngày khác nhau."                 | [context](../000_project-brief/context.md) §3                                            | Trips in our target group include payments in foreign currency, at exchange rates that change day to day. | 3          | 2        | **Reported**: [Tricount](app-tricount.md): reviewers chose it for multi-currency (US users). Nothing for Vietnam.                                                                                                                                                                                                                                         | Survey: domestic vs abroad trips. Interview if abroad.                                            |
| A25 | "A nợ B, B nợ C, C nợ A. Nếu không bù trừ thì cả nhóm chuyển tiền nhiều lần không cần thiết." | [context](../000_project-brief/context.md) §3                                            | Circular debts are common enough that netting them saves real transfers.                                  | 3          | 1        | chưa có nguồn. **Offered**: [Spliit](app-spliit.md) and [Settle Up](app-settle-up.md) offer "fewest transfers", which shows what they built, not how often circular debts happen.                                                                                                                                 | Interview: rebuild who owed whom at the end of the last trip.                                     |
| A26 | "Có nhóm mà một người cố tình mời cả bữa. Công cụ không nên làm họ ngại."                     | [context](../000_project-brief/context.md) §3                                            | Someone who treats the group feels awkward if a tool records it as a debt.                                | 3          | 1        | chưa có nguồn. **Reported**: [CafeF](src-cafef-reunion-bill.md) mentions people paying more to look generous, but not tools.                                                                                                                                                                                                                                   | Interview: a time someone treated the group. Concept test.                                        |

### Solution

What we assume about how a solution works for them, as the scenarios describe it.

| #   | Quote                                                                                         | Quoted from                                        | We believe that...                                                                               | Importance | Evidence | Source of evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | How to test                                                                                                 |
| --- | --------------------------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| A12 | "Một người nhập hết, người khác không thấy ngay" · "Ai nhập, và nhập vào lúc nào?"            | [context](../000_project-brief/context.md) §2      | One person enters all the costs, and the others don't see them right away.                       | 5          | 3        | **Reported**: [Chia Tiền Nhóm](app-chia-tien-nhom.md): a reviewer recommends it to the group's "thủ quỹ". **Reported**: [Spliit](app-spliit.md): a reviewer enters every expense themself. **Reported**: [Rick Steves](src-ricksteves-forum-non-app-member.md): the app was mostly on one phone. **Reported**: [Spreadsheet](app-spreadsheet.md): one person owns the sheet. | Interview: who wrote costs down. Competitor analysis: try the apps hands-on to see who can add costs.       |
| A20 | "Khi một người ứng tiền taxi lúc nửa đêm, họ muốn ghi khoản đó trong vài giây để không quên." | [brief](../000_project-brief/brief.md), scenario 1 | The person who pays would log the cost themself, right away, if it took only seconds on a phone. | 5          | 2        | **Reported**: [Settle Up](app-settle-up.md): a reviewer likes adding by tapping the payer first. **Reported**: [Spreadsheet](app-spreadsheet.md): sheets are a pain on a phone while travelling. **Reported**: [Chia Tiền Nhóm](app-chia-tien-nhom.md): a reviewer finds ticking members for each expense manual.                                                                                                    | Usability test: time to log a cost on a phone. Interview: who logged on the last trip.                      |
| A06 | "người giữ sổ muốn chia đúng theo món, để không ai phải trả phần của người khác."             | [brief](../000_project-brief/brief.md), scenario 2 | The bookkeeper wants to split meals by dish, so nobody pays for someone else's food.             | 4          | 2        | **Reported**: [CafeF](src-cafef-reunion-bill.md): some want by item, some want even for speed (reunions). **Offered**: [Zalo](app-zalo-chia-tien-nhom.md) offers even split only; [Splitwise](app-splitwise.md) charges for itemising; [Tricount](app-tricount.md) shows weights, not dishes. Each is that company's bet.                                                         | Interview: the last meal with different dishes. Concept test of a by-dish split.                            |
| A16 | "người giữ sổ muốn thấy ai còn nợ ai và chuyển tiền một lần là xong"                          | [brief](../000_project-brief/brief.md), scenario 3 | The bookkeeper wants to see who owes whom and settle in a single round of transfers.             | 3          | 2        | **Reported**: [Rick Steves](src-ricksteves-forum-non-app-member.md): some groups even out by taking turns to pay. **Offered**: [Settle Up](app-settle-up.md) built a "who pays next" view for that.                                                                                                                                                                                                                                                          | Interview: how they settled last time. Concept test.                                                        |
| A22 | "họ muốn xem được phần của mình mà không lộ phần của người khác."                             | [brief](../000_project-brief/brief.md), scenario 4 | Members want to see their own share without going through the whole group's list.                | 3          | 2        | **Reported**: [Tricount](app-tricount.md): two reviewers ask for a "my expenses only" view.                                                                                                                                                                                                                                                                                                                                                                                                          | Concept test of a "my share" view.                                                                          |
| A11 | "Mọi người phải cài và tạo tài khoản"                                                         | [context](../000_project-brief/context.md) §2      | Group members won't install an app or create an account just to split a trip.                    | 5          | 3        | **Reported**: [Splitwise reviews](src-splitwise-appstore-reviews.md), [Rick Steves](src-ricksteves-forum-non-app-member.md): the bookkeeper ends up entering for non-users. **Reported**: [Settle Up](app-settle-up.md): a reviewer doesn't want another app on their phone.                                                                                                                                         | Interview: the last time they were asked to install an app for a trip. Concept test of a no-install option. |

### Business

The market and the model around the solution. The brief says little here, so this group is thin; add rows as the scope firms up.

| # | Quote | Quoted from | We believe that... | Importance | Evidence | Source of evidence | How to test |
|---|---|---|---|---|---|---|---|
| A14 | "Chia tiền trong app ngân hàng hoặc ví điện tử" · "Tính năng này có sẵn không, và có ai dùng không?" | [context](../000_project-brief/context.md) §2 | People in Vietnam know about and use the split features in Zalo, banks or e-wallets for trips. | 4 | 2 | **Offered**: [Zalo](app-zalo-chia-tien-nhom.md): the feature exists (even split); no review mentions it. **Reported**: [Tuổi Trẻ](src-tuoitre-office-food-debts.md): the writer uses bank or e-wallet reminders. No usage data. | Survey: who knows and uses these features. Competitor analysis: try Zalo's split hands-on. |

## Priority

| Importance \ Evidence | Little evidence (1-2) | Some evidence (3) | Has evidence (4-5) |
|---|---|---|---|
| **High importance (4-5)** | **Test first**: A01, A02, A03, A20, A08, A13, A04, A06, A09, A14 | **Confirm with more people**: A11, A12, A19, A21 | **Keep/monitor**: none |
| **Lower importance (3 or less)** | **Later**: A25, A26, A10, A16, A17, A18, A22, A23, A24 | **Later**: none | **Ignore**: none |

"Test first" is sorted by importance, then by weakest evidence.

**Chosen top 3** (builder, 2026-12-19):

1. **A01**: one or two people pay for most shared costs and are paid back later, not everyone a little.
2. **A03**: working out who owes whom at the end of a trip takes noticeable time and causes disagreement.
3. **A12**: one person enters all the costs, and the others don't see them right away. It sits in "Confirm with more people" (evidence 3, all desk research), so interviews check it with our own users.

## To test

Proposed for the importance-5 rows in "Test first" and the two rows with no evidence. The order and pass criteria are proposals: agree or change them before testing, and don't change them after seeing the result. Interviews ask about the last real trip, not opinions. The research plan (Task 3, not written yet) may move some rows to other methods.

| Order | Assumption | How to test | Pass criteria (proposed) |
|---|---|---|---|
| 1 | A03: settling at the end takes time and causes disagreement | Interviews: "On your last group trip, walk me through how you worked out who owed whom." Ask how long it took and whether anyone was unhappy. | In most interviews, settling took more than one sitting or message round, or someone was unhappy with the result. |
| 2 | A01: one or two people front most costs | Same interviews: "Who paid for what on your last trip?" Map payers to costs. | In most interviews, one or two people paid most shared costs. If several people paid evenly, the brief's version holds instead. |
| 3 | A02: costs aren't written down as they happen | Same interviews: "When was each cost first written down, and where?" Ask to see the note, chat or sheet if they still have it. | In most interviews, most costs were first written down after the day they were paid, or never. |
| 4 | A20 vs A12: who logs costs | Same interviews: "Who wrote the costs down, and when?" Look for whether payers logged their own costs or one person did it all. | Decide before the interviews which pattern counts. Proposed: A12 holds if one person logged most costs in most interviews. |
| 5 | A08: some members want to hide their spending | Same interviews, asked last: "Was there a cost on that trip you'd rather the group hadn't seen? What happened?" | At least one interviewee describes a real moment they wanted a cost kept from the group. If none do, drop privacy from the core. |
| 6 | A13: chat messages get lost | Same interviews: "If costs were posted in the group chat, how did the bookkeeper find them at the end?" | In most interviews where the chat was used, the bookkeeper had to scroll back, ask again, or missed a cost. |

## What this cannot tell us

- The scores are Claude's judgement, not measurements. The builder corrects them.
- All evidence so far is desk research: what other products, writers and reviewers published. Most is outside Vietnam, and none is from our users.
- "Offered" sources show what companies bet on, which may itself be untested.
- Assumptions that are in neither the brief nor the library are missing, including real business ones (who pays, how it spreads in a group).
- No test has been run, and the "To test" rows aren't yet in the research plan.
