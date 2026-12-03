---
name: session-report
description: Write the session report in docs/DELIVERABLE/0-session at the Ending of a work session, only after the user says yes. Use when the work looks finished and the session may close, or when the user asks for a session report, summary, or log.
---

# Session report

Used at the **Ending** (after Phase 3): the work looks finished and the session might close.

## 1. Ask first

Ask the user something like: "Looks like we're done for this session. Should I write the session report and close
the session?" Continue only if they say yes. If not, stop here.

## 2. Gather the facts (don't guess)

- **Date** (today, `YYYY-MM-DD`) and **who worked** (names/initials from `docs/MEMBERS.md`; ask if unsure).
- **Agent used** (e.g. Claude Code, OpenCode + model).
- **Goal** of the session, and **what was actually done**.
- **Commits** from this session: check `git log --oneline`. Use real hashes only.
- **Decisions** added to `docs/DECISIONS.md` and **items** added to `docs/BACKLOG.md` (by ID).
- **Open items** and **next steps**.

## 3. Write the report

File: `docs/DELIVERABLE/0-session/YYYY-MM-DD_<initials>_<topic>.md`
- `<topic>` = 2–4 words, lowercase-with-dashes (e.g. `test-levels-analysis`).
- Several contributors → join initials with `-` (e.g. `jc-ab`).

Keep it short. Skip any section that would be empty.

```markdown
# Session — <topic in plain words>

**Date:** YYYY-MM-DD · **Contributors:** <names> · **Agent:** <tool + model>

## Goal
<one or two sentences>

## What was done
- <change> (commit `abc1234`)

## Decisions and backlog
- <D-00X / B-00X: one line each>

## Open items / next steps
- <item>

**AI tools used:** <optional, one line>
```

## 4. Update the index

Add one row to the table in `docs/DELIVERABLE/0-session/README.md`:
`| YYYY-MM-DD | <topic> | <contributors> | [report](<file name>) |`

## 5. Commit

`docs: add session report <topic>`. No AI trailers. Do not push unless the user asks.

## Never

- Never touch `docs/DELIVERABLE/DECLARATION.md`.
- Never invent work, commits, or results that didn't happen in this session.
