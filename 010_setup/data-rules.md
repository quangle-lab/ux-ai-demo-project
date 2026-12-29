# Data rules

What an AI agent may read and write in this project. If something isn't listed, ask first.

## Access by data type

| Data | Where it lives | Read | Write |
|---|---|---|---|
| Course brief and context | `000_project-brief/` | ✅ | ❌ Never |
| Phase work (questions, insights, persona, flows…) | `010_`…`060_` folders and `insights/` | ✅ | ✅ |
| Interview and test notes, anonymised | `P01_notes.md`, `T01_notes.md`… | ✅ | ⚠️ Only from material the builder provides. Never invent content. |
| Prototype code | `050_prototype/app/` | ✅ | ✅ |
| Skills and agents | `.claude/` | ✅ | ⚠️ When asked |
| Repo setup (`README.md`, `CLAUDE.md`, `.gitignore`) | repo root | ✅ | ⚠️ When asked |
| Images and screenshots | `assets/` | ✅ | ⚠️ Only if personal info is blurred or removed |
| Raw recordings and full transcripts | outside the repo | ❌ | ❌ |
| Who is behind each ID (P01 = real person), contacts, consent forms | outside the repo | ❌ | ❌ |

## Consent and recordings

The builder does both of these, for interviews and test sessions:

- **Ask permission first.** Before starting, tell the participant what the session is for, how their notes will be used and that the anonymised notes will be public in this repo. Ask separately for permission to record. If they say no to recording, take written notes only.
- **Delete the recording once done.** "Done" means the anonymised notes file is written and checked against the recording. Delete every copy, including cloud backups, the trash and any full transcript.

## Anonymising notes

When turning material into a notes file, the agent must:

- replace people's names with source IDs (`P01`, `P02`…, `T01`…), including friends and family they mention
- remove phone numbers, emails, social handles, addresses and workplaces
- remove bank or e-wallet account numbers, payment QR codes and screenshots of banking apps
- keep spending amounts only when the insight needs them

If the agent finds personal data that wasn't removed, it stops, tells the builder, and doesn't copy it anywhere.

## Never push to Git

This repo is public. These never go in a commit, by the builder or an agent:

- **Participant information:** names, contacts, bank or e-wallet numbers, payment QR codes, consent forms, recordings, full transcripts, or the list matching IDs to real people
- **Keys and passwords:** API keys, access tokens, passwords, private keys, `.env` files
- **Real data in the prototype:** use made-up names, expenses and bank details
- **Confidential work material:** employer documents, meeting notes, emails or Drive content
- **Files about your computer:** local folder paths, logs, personal editor state

Anything in browser code is visible to visitors, so the prototype never contains a real API key. Use mock data, or keep the key on a server.

**Before each commit:** review the changed files, and read new notes in full for personal details. `.gitignore` only catches known file types.

**If something leaks:**

1. Tell the builder straight away.
2. For a key or password, cancel it first, then remove it.
3. Remove it from the Git history too. Deleting it in a new commit isn't enough. The builder approves any history rewrite.
4. For participant information, the builder also tells the participant.

## Leaving the repo

- No participant data, even anonymised, goes to outside services (websites, other AI tools, public links) unless the builder asks for it.
- Anything committed to Git counts as shared.
