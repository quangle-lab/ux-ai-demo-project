---
date_checked: 2026-12-26
author: Claude (AI agent)
status: draft
---
# Research Plan

How we answer each [research question](research-questions.md), and which decision each answer serves. The methods are the builder's choices (2026-12-19). The plan started with 2 interviews and now covers 8: P01 to P04, then P05 to P08, added on 2026-12-26.

## Interviews

All eight are done and have cleaned notes in `022_interviews/`, which stay out of Git. The notes come from AI transcripts. Those for P01, P05, P06 and P07 say they haven't been checked word for word against the audio, and P08's source doesn't say.

| ID | Date | Part in the money | Group | Main trip discussed |
|---|---|---|---|---|
| P01 | 2026-12-20 | Paid for the room; each payer logged their own costs | Close colleagues, 5 people | Nha Trang, 3 days, this month |
| P02 | 2026-12-19 | Bookkeeper on this trip, member on others | Friends, 4 people | Đà Lạt, 5 days, almost a year ago |
| P03 | 2026-12-22 | One of several payers, started the settling up | University friends, 4–6 people | Arizona, 4 days, April 2026 |
| P04 | 2026-12-22 | Member | Neighbouring families, 47 people | Yearly camping trip, date not stated |
| **P05** | 2026-12-21 | Bookkeeper, pays first about 80% of the time | Friends, 3 people | Sài Gòn, 3–5 days, date not stated |
| **P06** | 2026-12-21 | Member; people took turns paying | Close friends, 3 people | Taiwan, 6 days, date not stated |
| **P07** | 2026-12-22 | Paid up front for the room and transport; no bookkeeper | Former colleagues, now friends, 3 people | Đà Lạt, 3 days, about 2 weeks before. Also a company trip to Thailand, around 2023 |
| **P08** | 2026-12-23 | Did the sums after the trip | Friends, 7 people, changing by day | Đà Lạt, August 2026 |

**Bold** marks the four new interviews. Some source files use other codes for the same people (P06 is "P02" there, P07 and P08 are both "P03"), so always cite the IDs in this table.

**To confirm by the builder:** consent to record. The notes only state a yes for P01, P06 and P07. For P02 and P05 the interviewer says they will record, but no clear yes appears. For P03, P04 and P08 the notes don't mention it.

## Plan per research question

| RQ | Method | Why this method | Decision it serves | Effort | Date | Status |
|---|---|---|---|---|---|---|
| [RQ1 · Before](research-questions.md): who fronts the money, and how the group agrees | Interviews (P01–P08) | The "how did you agree" story and the trust behind it only come out in conversation. | Target group, primary user, setup moment, how much proof to show | Covered in the interviews (about 15 min of each) | 2026-12-19 to 2026-12-23 | Done: interviews analysed in the [report draft](report.md) |
| [RQ2 · During](research-questions.md): who records the costs, and why tracking breaks down | Interviews (P01–P08) + artefact review + app check | The chat, note or sheet shows what was really recorded, not only what people remember. Trying the apps shows who can add costs in each one, beyond what their pages say. | Who scenario 1 is for, which breakdown to fix first, where the solution lives, what others see during the trip | Interviews: about 20 min of each. Artefact review: about 15 min per participant. App check: 2–3 h | Interviews 2026-12-19 to 2026-12-23. App check: new date to set | Partly done: interviews analysed, app check not started |
| [RQ3 · After](research-questions.md): how hard settling up is, the tipping point, whether the group holds | Interviews (P01–P08) | Tension and tipping points need a story; a survey can't get at them. | Go or no-go on the core problem, where to step in, track only or help collect, which hard cases are in scope | Covered in the interviews (about 15 min of each) | 2026-12-19 to 2026-12-23 | Done: interviews analysed in the [report draft](report.md) |

Status: **Not started** → **Scheduled** → **Partly done** → **Done**, or **Dropped** with a reason.

**What this plan can't tell us.**

- Eight interviews still can't compare friends, colleagues and family. Most are about groups of friends. Only P01 and P07's Thailand trip cover colleagues, and only P04 covers families. A short survey would be the way to compare them later.
- Some trips are older than the 3 months we aimed for: P02's (almost a year), P03's (April) and P08's (August). Details may be misremembered.
- P01, P06 and P07 were also asked about imagined features (AI, location, bank links). Those answers are opinions, not past events.
- There was no full artefact review. P04 opened the group's Excel file during the call. P08's source links a picture of the spending table, but the picture is missing. For the rest, RQ2 relies on memory.
- Settling was hard for P08's changing group of seven and easy for most small groups. Group size, people coming and going, and the tool all vary at once, so these interviews can't say which one matters most.
- The app check uses the builder's own accounts and made-up data. It shows what each app allows, not how people use it.

## Steps

| # | Step | Serves | Effort | Date | Status |
|---|---|---|---|---|---|
| 1 | Recruit participants (message below) | All | 1 h, plus waiting for replies | By 2026-12-23 | Done, 8 people |
| 2 | Write the interview plan and draft questions in [022_interviews/guide.md](022_interviews/guide.md) | All | 2 h | 2026-12-19 | Done (draft) |
| 3 | App check: try Zalo's split, Splitwise and Chia Tiền Nhóm hands-on with made-up data. Note who can add costs and what others see. | RQ2 | 2–3 h | Was 2026-12-21, new date to set | Not started |
| 4 | Interview P01 to P04 | RQ1–3 | 45–60 min each (planned) | 2026-12-19 to 2026-12-22 | Done |
| 5 | Interview P05 to P08 | RQ1–3 | 45–60 min each (planned) | 2026-12-21 to 2026-12-23 | Done |
| 6 | Keep the raw transcripts outside the repo. Write anonymised notes in `022_interviews/P01_notes.md` to `P08_notes.md`. | All | 1 h each | P01–P04 by 2026-12-22, P05–P08 on 2026-12-26 | Done |
| 7 | Group P01–P04 into [themes](themes.md), [insights](023_insights/README.md) and a [report draft](report.md) | All | – | 2026-12-26 | Done (draft) |
| 8 | Add P05–P08 to the themes, insights and report, and check what they change | All | – | 2026-12-26 | Done (draft, for the builder to check) |
| 9 | Update the RQ status in [research-questions.md](research-questions.md) and the evidence in [assumptions.md](assumptions.md) | All | 1 h | After step 8 | Not started |

## Timeline

What happened so far. Steps 3 and 9 have no date yet, so they aren't shown.

```mermaid
gantt
    title Research so far, December 2026
    dateFormat YYYY-MM-DD
    section Prepare
    Interview guide             :done, a1, 2026-12-19, 1d
    section Interviews
    P02                         :done, b1, 2026-12-19, 1d
    P01                         :done, b2, 2026-12-20, 1d
    P05 and P06                 :done, b3, 2026-12-21, 1d
    P03, P04 and P07            :done, b4, 2026-12-22, 1d
    P08                         :done, b5, 2026-12-23, 1d
    section Afterwards
    Notes for P01 to P04        :done, c1, 2026-12-20, 3d
    Themes, insights and report :done, c2, 2026-12-26, 1d
    Notes for P05 to P08        :done, c3, 2026-12-26, 1d
```

## Recruiting

**Who to look for:**

- Went on a group trip of 2 nights or more in the last 3 months, so they still remember the details (context §4).
- Someone who paid for most shared costs or kept track of the money.
- Someone who mostly paid back later.
- Ideally from different groups, so the interviews cover more than one group type.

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
- Keep contacts, consent and the list matching participant IDs to real people outside the repo.
