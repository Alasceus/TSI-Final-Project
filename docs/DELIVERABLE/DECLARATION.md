# AI Use Log

Record of AI use in this project, kept until the official AI Use Declaration Form
([`docs/SOAL.md`](../SOAL.md), Section 4.3) is completed. Prompts are summarized.

- **Tool:** Claude Code (Claude Opus 5.5), Gemini (Hydrogen), Claude Chat, OpenCode
- **Responsibility:** All decisions and final review are made by the group members.

## Log

| Session | Date | Prompt summary | AI contribution | Output |
|---|---|---|---|---|
| 1 | 2026-12-04 | Repository setup suggestion (structure) and drafting; comparison/discussions of candidate systems (Mealie vs Docist) | Comparison of options based on criterion and requirements; drafting of rules, templates, guides and testing principles | Repository structure, `docs/` folder    |
| 2 | 2026-12-04 | Compatibility review of Mealie and Docist; smoke test in one machine for compatibility testing before final decision    | Review of source code and licenses; execution of the smoke test in one machine; drafting of the setup-guide for other members to be able to deploy the same environment | Setup guide `guide/`, basis for the system choice |
| 3 | 2026-12-05 to 2026-12-06 | Recording of group decisions; compatibility check of testing tools     | Execution of the tool checks (no test scenario or cases, dry run only); drafting of decision entries, guides and the Mealie map | Decisions log, guides on mealie's features |
| - | 2026-12-10 to 2026-12-13 | Alignment with the clarified requirements; review of scenario ideas | Revision of document wording, and discuss the basis for the Test Scenario split; comparison of scenario ideas with Mealie's source code | changes on `docs/SOAL.md` Section 7, testing notes |
| 4 | 2026-12-14 to 2026-12-15 | Options for unit, API and Playwright tests; documentation and review of the selected scenarios | Listing of options; drafting of scenario descriptions, test steps, test data and expected results | Deliverable 1 |
| 5 | 2026-12-16 | Completion of Deliverable 1; drafting and shortening of Deliverables 2 and 3; light setup of the test tools | Drafting of the level analysis, test techniques, justifications based on the team's discussions and decision entry; setup and trial of the tools; four example scripts | Deliverables 1 to 3, `tools/`, decision D-007 |

## Division of work: Deliverable 1

| Group members | AI |
|---|---|
| Definition and Scope of the five big scenarios and the test structure; selection and assignment of scenarios; rule for expected results and searching for Test Scenario/Case template| Comparison with Mealie's source code; proposal of options; drafting of scenarios and test cases based on Mealie's source code and lists of modules |

## Division of work: Deliverables 2 and 3

| Group members | AI |
|---|---|
| Choice of modular automation, the four tools and experience-based manual testing; selection of the content to keep | Assignment of techniques to the scenarios; drafting of the text and justifications based on the discussion |

## Other AI use

| Member | Purpose | Tool |
|---|---|---|
| BAW, JPK, WRP | General questions, learning, Mealie setup and feature exploration.  | Claude Chat, Gemini, OpenCode  |
| JCE | Questioning about automated testing and Mealie's AI features from the code | Claude Code |


