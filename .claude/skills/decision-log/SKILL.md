---
name: decision-log
description: Record, change, or check a project decision in docs/DECISIONS.md. Use when the team makes a significant project-level decision (SUT, tools, test approach, bug process, templates, collaboration), wants to change an existing decision, or when a request conflicts with a recorded decision.
---

# Decision log

## What qualifies

Only **significant, project-level** decisions: choices that change how the project is done or graded.
Examples: the SUT, testing tools, test levels and approach, the bug process, templates, collaboration rules.

Not decisions for this log: agent setup, tool settings, wording, small reversible choices. If unsure, ask the user.

## Before adding

1. Read `docs/DECISIONS.md`. Is there already a decision in this area?
   - Same direction → no new entry. (If the user agrees, clarify the existing entry's scope instead.)
   - Goes against it → see **Conflicts** below.
2. Confirm with the user: the decision in one sentence, who decided, and why.

## Entry format

Append at the end of `docs/DECISIONS.md`, using the next free number.

```markdown
### D-00X — <short title>

- **Date:** YYYY-MM-DD
- **Status:** Accepted
- **Decided by:** <names or initials>
- **Decision:** <one or two sentences>
- **Why:** <main reasons>
- **Alternatives considered:** <option — why not chosen>
- **Scope:** <what it covers and doesn't cover; what it affects>
```

## Changing a decision

Ask the user which kind of change it is:

- **Adjusting it** (same topic, details change): edit the entry in place. Add a line right after **Decided by**:
  `- **Revised:** YYYY-MM-DD by <full name / @handle>. Was: <what it said before>. Now: <what changed>.`
  Add "(revised YYYY-MM-DD)" to its status in the index table. Never remove an earlier `Revised:` line.
- **Replacing it** with a different decision: add a new entry with `**Supersedes:** D-00X`, and change only the old
  entry's status to `Superseded by D-00Y`.

## Conflicts

If a request goes against an Accepted decision: **stop**, name the decision ID, and ask the user to choose:
- **(a) change the decision** → add a new superseding entry, or
- **(b) clarify its scope** → maybe the request is outside what the decision covers.

Don't continue until they choose.

## Merge conflicts in DECISIONS.md

If two branches added the same D-number, keep both entries and renumber the later one to the next free number
(and update anything that links to it).

## Commit

`docs: record D-00X <short title>`. No AI trailers.
