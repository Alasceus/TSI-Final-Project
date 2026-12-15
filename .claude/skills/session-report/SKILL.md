---
name: session-report
description: Draft or update the short session report in docs/DELIVERABLE/0-session at the Ending, only after the user says yes. Use when the work looks finished and the session may close, or when the user asks for a session report, summary, or log.
---

# Session report

Used at the **Ending** (after Phase 3): the work looks finished and the session might close.

**A session is a group work period**: it can span several days and several chats, and include several members.
It is not one chat. **You only see one chat**, so you only know part of what happened. The report is the members' own:
you format it, fill in what you can prove, and leave the rest for them.

## 1. Ask first

Ask the user whether to write the session report. Also ask: **new session, or update the current session's report?**
Continue only if they say yes.

## 2. What you may fill in

- **Only what you can prove:** commits (`git log --oneline`), changed files, entries in `docs/DECISIONS.md` and
  `docs/BACKLOG.md`, real test results, or a member's own words in this chat.
- **Everything else stays `(fill in)`.** That includes who took part and who did what, unless a member told you.
- Ask the user once what happened outside this chat and who was involved. If they don't know, leave `(fill in)`.
  Never leave someone out silently, and never guess.

## 3. File name

`docs/DELIVERABLE/0-session/session-<n>_<YYYY-MM-DD>_<Title-With-Capitals>.md`
- `<n>` = next session number (look at the existing reports).
- `<YYYY-MM-DD>` = first day of the session.
- `<Title-With-Capitals>` = short title, words joined by `-`, capitals kept (e.g. `Repository-Initialization`).
- **No names in the file name**: they go in the header.

## 4. Structure

About one page. Plain words. Explain every code or ID next to it.

```markdown
# Session <n>: <Title in plain words>

- **Date:** YYYY-MM-DD (or YYYY-MM-DD to YYYY-MM-DD)
- **Who took part:** <Full Name / @github-handle>, …
- **Goal:** <one sentence>
- **AI used for:** <tool, and what for, in one line, or "nothing">

## What we did

| Topic | Result | Who |
|---|---|---|
| <a few words> | <one or two sentences> | <initials, or (fill in)> |

## Decisions

- <one line each, with the decision ID if it's in docs/DECISIONS.md, or "None">

## Still open and next steps

- [ ] <task or question>
```

**Keep it fair:**
- Write results, not stories: what came out of it, not who led, pushed back or corrected whom.
- "Who" is initials only, in alphabetical order, the same for everyone.
- No praise, no blame, no comments on who did more or less.
- One row per topic, however long it took.
- Leave out failed attempts, commit lists and other detail that git already keeps.
- "AI used for" is always filled in: `docs/SOAL.md` Section 4.1 asks us to disclose AI use.

## 5. Hand it to the user

You **draft**; the members fill in the gaps and edit before anything is committed. List the `(fill in)` spots for the
user. Leave the file uncommitted unless the user says otherwise. When it's final, add a row to the table in
`docs/DELIVERABLE/0-session/README.md`, then commit with `docs: add session <n> report`. No AI trailers. Do not push
unless the user asks.

## Never

- Never add to `docs/DELIVERABLE/DECLARATION.md` (our AI use log) unless the user asks, and never touch the official form
  (.docx).
- Never invent work, commits, or results that didn't happen.
