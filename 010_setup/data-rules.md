# Data rules

What an AI agent may read and write in this project. If something isn't listed, ask first.

## Access by data type

| Data | Where it lives | Read | Write |
|---|---|---|---|
| Course brief and context | `000_project-brief/` | ✅ | ❌ Never |
| Phase work (questions, insights, persona, flows…) | `010_`…`060_` folders | ✅ | ✅ |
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

## Leaving the repo

- No participant data, even anonymised, goes to outside services (websites, other AI tools, public links) unless the builder asks for it.
- Anything committed to Git counts as shared.
