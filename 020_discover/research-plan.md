---
date_checked: 2026-12-19
author: Claude (AI agent)
status: draft
---

# Research plan

How we answer each [research question](research-questions.md), and which decision each answer serves. The methods and the number of interviews are the builder's choices (2026-12-19). Dates are proposals: move them to fit your week.

**Interviews:** 2 people from recent group trips. One was the payer or bookkeeper, one was a regular member who paid back later. This follows the two views the context suggests (context §4).

## Plan per research question

| RQ | Method | Why this method | Decision it serves | Effort | Planned date | Status |
|---|---|---|---|---|---|---|
| [RQ1 · Before](research-questions.md): who fronts the money, and how the group agrees | Interview (P01, P02) | The "how did you agree" story and the trust behind it only come out in conversation. | Target group, primary user, setup moment, how much proof to show | Covered in the interviews (about 15 min of each) | 2026-12-22 to 2026-12-23 | Not started |
| [RQ2 · During](research-questions.md): who records the costs, and why tracking breaks down | Interview (P01, P02) + artefact review + app check | The chat, note or sheet shows what was really recorded, not only what people remember. Trying the apps shows who can add costs in each one, beyond what their pages say. | Who scenario 1 is for, which breakdown to fix first, where the solution lives, what others see during the trip | Interviews: about 20 min of each. Artefact review: about 15 min per participant. App check: 2–3 h | App check 2026-12-21. Interviews 2026-12-22 to 2026-12-23 | Not started |
| [RQ3 · After](research-questions.md): how hard settling up is, the tipping point, whether the group holds | Interview (P01, P02) | Tension and tipping points need a story; a survey can't get at them. | Go or no-go on the core problem, where to step in, track only or help collect, which hard cases are in scope | Covered in the interviews (about 15 min of each) | 2026-12-22 to 2026-12-23 | Not started |

Status: **Not started** → **Scheduled** → **Done**, or **Dropped** with a reason.

**What this plan can't tell us.**

- With 2 interviews, RQ1 can't compare friends, colleagues and family. Each interview covers one or two group types at most, so the target-group decision will rest on very little. A short survey would be the way to compare them later.
- Artefact review depends on participants agreeing to show their chat or sheet. If they don't, RQ2 relies on memory.
- The app check uses the builder's own accounts and made-up data. It shows what each app allows, not how people use it.

## Steps

| # | Step | Serves | Effort | Planned date | Status |
|---|---|---|---|---|---|
| 1 | Recruit 2 participants (message below) | All | 1 h, plus waiting for replies | 2026-12-19 to 2026-12-21 | Not started |
| 2 | Write the interview plan and draft questions in [interviews/guide.md](interviews/guide.md) | All | 2 h | 2026-12-20 | Done (draft, 2026-12-19) |
| 3 | App check: try Zalo's split, Splitwise and Chia Tiền Nhóm hands-on with made-up data. Note who can add costs and what others see. | RQ2 | 2–3 h | 2026-12-21 | Not started |
| 4 | Interview P01 (payer or bookkeeper), with artefact review if they agree | RQ1–3 | 45–60 min, plus 30 min notes | 2026-12-22 | Not started |
| 5 | Interview P02 (regular member), with artefact review if they agree | RQ1–3 | 45–60 min, plus 30 min notes | 2026-12-23 | Not started |
| 6 | Keep the raw transcripts outside the repo. Write anonymised notes in `interviews/P01_notes.md` and `P02_notes.md`. | All | 1 h each | 2026-12-23 to 2026-12-24 | Not started |
| 7 | Update the RQ status in [research-questions.md](research-questions.md) and the evidence in [assumptions.md](assumptions.md) | All | 1 h | After step 6 | Not started |

## Timeline

```mermaid
gantt
    title Research plan, week of 2026-12-19
    dateFormat YYYY-MM-DD
    section Prepare
    Recruit 2 participants      :a1, 2026-12-19, 3d
    Interview guide             :a2, 2026-12-20, 1d
    App check (RQ2)             :a3, 2026-12-21, 1d
    section Interviews
    P01 payer or bookkeeper     :b1, 2026-12-22, 1d
    P02 regular member          :b2, 2026-12-23, 1d
    section Afterwards
    Anonymised notes            :c1, 2026-12-23, 2d
    Update RQs and assumptions  :c2, after c1, 1d
```

## Recruiting

**Who to look for:**

- Went on a group trip of 2 nights or more in the last 3 months, so they still remember the details (context §4).
- **P01:** paid for most shared costs or kept track of the money.
- **P02:** mostly paid back later.
- Ideally from different groups, so the two interviews cover two group types.

**Screening questions** (before booking):

1. When was your last group trip, and who went: friends, colleagues or family?
2. On that trip, what was your part in the money: did you mostly pay, keep track, or pay back?

**Invitation to send** (draft, in Vietnamese; edit before sending):

> Chào bạn, mình đang làm một dự án nhỏ trong khoá học UX về chuyện chia tiền khi đi chơi nhóm. Mình muốn nghe bạn kể lại chuyến đi nhóm gần nhất của bạn: ai trả tiền, ghi lại thế nào và chốt tiền ra sao. Không có câu trả lời đúng sai.
>
> Buổi nói chuyện khoảng 45–60 phút, online hoặc gặp trực tiếp, vào [ngày/giờ]. Mình sẽ xin phép trước nếu muốn ghi âm, và sẽ dùng công cụ AI để chép lại và tóm tắt nội dung. Ghi chú sẽ được ẩn danh: không có tên, số điện thoại hay số tài khoản của bạn.
>
> Bạn có tiện tham gia không?

**Before each interview** (the builder does this, see [data rules](../010_setup/data-rules.md)):

- Explain what the session is for and that the anonymised notes will be public in this repo.
- Ask separately for permission to record, and say that AI is used to transcribe and process the recording.
- Keep contacts, consent and the list matching P01/P02 to real people outside the repo.
