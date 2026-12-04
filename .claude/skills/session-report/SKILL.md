---
name: session-report
description: Draft or update the session report in docs/DELIVERABLE/0-session at the Ending, only after the user says yes. Use when the work looks finished and the session may close, or when the user asks for a session report, summary, or log.
---

# Session report

Used at the **Ending** (after Phase 3): the work looks finished and the session might close.

**A session is a group work period** — it can span several days and several chats, and include several members.
It is not one chat. The report summarizes the whole session.

## 1. Ask first

Ask the user whether to write the session report. Also ask: **new session, or update the current session's report?**
Continue only if they say yes.

## 2. Gather the facts (don't guess)

- **Dates** of the session, and **contributors** (name and GitHub handle — ask if unsure; `docs/MEMBERS.md` may help).
- **Tools used** (e.g. Claude Code, OpenCode + model).
- **Goal**, and **what was actually done**. Check `git log --oneline`; use real commit hashes only.
- **Decisions** recorded in `docs/DECISIONS.md`, plus who decided or contributed what and what was discussed.
- **External sources** used (research, documents, standards, templates).
- **Open items** (including backlog questions) and **next steps**.

## 3. File name

`docs/DELIVERABLE/0-session/session-<n>_<YYYY-MM-DD>_<Title-With-Capitals>.md`
- `<n>` = next session number (look at the existing reports).
- `<YYYY-MM-DD>` = first day of the session.
- `<Title-With-Capitals>` = short title, words joined by `-`, capitals kept (e.g. `Repository-Initialization`).
- **No names in the file name** — contributors go in the header.

## 4. Structure

Keep it short and plain. Explain every code or ID in plain words.

```markdown
# Session <n> — <Title in plain words>

- **Date:** YYYY-MM-DD (or YYYY-MM-DD to YYYY-MM-DD)
- **Contributors:** <Full Name / @github-handle>, …
- **Tools used:** <tool + model>
- **Session summary:** <one sentence>

## 1. Goal
## 2. What was done
## 3. Decisions made
<!-- Decision-log entries, plus who decided or contributed what and what was discussed.
     Leave out unimportant or private details. -->
## 4. External sources used
## 5. Open items
## 6. Next steps
## 7. AI tools used
<!-- One paragraph on the AI agent's role; one paragraph on each member's role. -->
```

## 5. Hand it to the user

The agent **drafts**; the member edits before anything is committed. Leave the file uncommitted unless the user says
otherwise. When it's final, add a row to the table in `docs/DELIVERABLE/0-session/README.md`, then commit with
`docs: add session <n> report`. No AI trailers. Do not push unless the user asks.

## Never

- Never touch `docs/DELIVERABLE/DECLARATION.md`.
- Never invent work, commits, or results that didn't happen.
