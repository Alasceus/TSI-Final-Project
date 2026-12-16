# 2. Test Techniques: Analysis and Justification

**Due:** Session 7, **Graded under:** Criterion 2 (20%), **Status:** In progress

**System under test:** Mealie `v3.32.0`, **Version:** 1.0, **Date:** 2026-12-16

## Requirement

An analysis of the test techniques that apply to the case study, with a justification for each choice
([`docs/SOAL.md`](../../SOAL.md), Sections 3 and 5.2). The scenarios and test cases are in
[Deliverable 1](../1-test-scenarios/README.md).

## Summary

| Group | Technique | Used for |
|---|---|---|
| Black-box | Equivalence partitioning | Fields, text and files with clear groups of valid and invalid input |
| Black-box | Boundary value analysis | Rules with a limit, such as 100,000 characters or "not negative" |
| Black-box | Decision table testing | Results that depend on several conditions together |
| Black-box | State transition testing | An item that changes state, such as a missing food that is created |
| Black-box | Use case testing | Complete user tasks in the browser and through the API |
| White-box | Branch coverage | A measurement of the code reached by the unit tests |
| Experience-based | Error guessing and exploratory testing | Manual testing of the five big scenarios |

## Basis for the choice

| Factor | Mealie | Effect |
|---|---|---|
| Type of system | Many forms, free text and imported data | Not every input can be tested, so inputs are divided into groups |
| Complexity | Some results depend on several conditions | Decision tables are used for these |
| Test objective | To find defects that a user would notice | Expected results describe what a user expects |

## Techniques

| Technique | Meaning | Reason for Mealie |
|---|---|---|
| **Equivalence partitioning** | The input is divided into groups that should be treated the same way. One value per group is tested | An email or an ingredient can be written in endless ways. A few groups represent them all |
| **Boundary value analysis** | The values at and next to a limit are tested | Mistakes such as "less than" instead of "at most" appear only at the limit |
| **Decision table testing** | Conditions are combined into rules, each with its expected result. Each selected rule is tested | Testing one condition at a time would miss faults in their combination |
| **State transition testing** | The states of an item and the events that change them are tested, including refused changes | The same action can lead to another state, for example when permission is missing |
| **Use case testing** | A task is followed from start to end, with its main path and its exceptions | It shows whether the parts work together for the user |
| **Branch coverage** | The share of the branches (if and else paths) reached by the tests is measured | It shows which parts of a function the black-box cases did not reach |
| **Error guessing** | Cases are based on where defects are usually found | Editing in two tabs, the back button and unusual names are rarely described in documentation |
| **Exploratory testing** | Tests are designed and carried out at the same time, guided by a goal and a time limit | It finds problems that no one thought of in advance |

## Unit level

Each scenario has one main technique. A second one is added only when the rule has a limit.

| Scenario | Technique | Application | Justification |
|---|---|---|---|
| S1-UF1 Required fields | Equivalence partitioning; boundary value analysis | Groups: real text, only spaces, empty. Limit: 0 and 1 letter | The rule has one valid group, and its limit is the first letter |
| S1-UF2 Email format | Equivalence partitioning | Valid: normal, with plus sign and country ending. Invalid: no @, no ending, a space, two @ signs | Each invalid group breaks one part of the format, so a failure points to that part |
| S1-UB4 Passwords match | Equivalence partitioning | Same; different text; different capital letters; extra space | Two texts can differ in several ways, and each way is its own group |
| S1-UF5 Password strength | Equivalence partitioning | One group per reason for a weak password, and one per higher label: Good, Strong, Very Strong | The groups follow the result, so every label is reached |
| S2-UF2 Servings and yield | Equivalence partitioning; boundary value analysis | Groups: whole number, decimal, empty, number with text. Limit: 0 and -1 | "Not negative" is a limit, and 0 is its lowest valid value |
| S2-UB4 Ingredient amount | Equivalence partitioning; boundary value analysis | Groups: whole number, decimal, empty. Limits: 0 and -1; 3 and 4 decimals | The rule has two limits: the lowest amount and the number of decimals |
| S2-UB7 Cleaning imported data | Equivalence partitioning | One group per form of website data: servings, yield, time code, time as text, tags, missing | Websites write the same data in different forms, and each form is cleaned differently |
| S2-UF8 Website link | Equivalence partitioning | Valid: https, http, spaces around it. Invalid: no http, another kind of link, plain text | Every link belongs to one of these groups |
| S3-UB1 Amounts and fractions | Equivalence partitioning | One group per way to write an amount: whole, fraction, fraction sign, mixed, with a comma, none | The parser can read one form correctly and another one wrongly, so every form is tested |
| S3-UB2 Text in brackets | Equivalence partitioning | One group per position of the brackets, and one for two pairs | The position decides whether unit and food are still found |
| S3-UF7 Create missing food | State transition testing | States: missing, linked. Events: create, meet the same name again, add as another name, refusal by the server | The result depends on the state of the food, and a refusal must leave the state unchanged |
| S3-UB10 Comments | Equivalence partitioning | Valid: normal, spaces around the text, very long. Invalid: empty, only spaces | The rule separates real text from empty text. Mealie states no maximum length, so there is no upper limit to test |
| S4-UB3 Merging items | Decision table testing | Conditions: same food, units that fit, item ticked, same note | Two items are merged only when several conditions are true together |
| S4-UF6 Planner rules | Decision table testing | Conditions: day, meal type, rule for any day, meal for the whole week | Whether a rule applies depends on the combination of day and meal type |
| S4-UB7 Random dish | Equivalence partitioning | Groups: no recipe, one recipe or several recipes fit; no rule; meal for the whole week | The chosen dish is random, so the test checks the group it comes from and not the exact dish |
| S4-UF12 Create a list | Equivalence partitioning | Valid: normal name, spaces around it. Invalid: empty, only spaces, error from the server | The name and the answer of the server each have a valid and an invalid group |
| S5-UB1 Provider fields | Equivalence partitioning; boundary value analysis | One invalid field per case. Limit of the waiting time: 0 and -1 | One mistake at a time shows which field was refused |
| S5-UB5 AI confidence | Equivalence partitioning | Right result; wrong amount; made-up note; missing food; no unit in the text | Each kind of mistake should lower the score by itself |
| S5-UB8 Very long text | Boundary value analysis | 99,999, 100,000 and 100,001 characters; a long page next to a short text | The rule is one exact limit, so the values below, at and above it are tested |
| S5-UB9 Clean-up of normal imports | Decision table testing | Conditions: AI on, setting on, AI succeeds | The AI step runs only when two conditions are true, and a third decides what happens after it |

### Example of a decision table: S5-UB9

| | TC-1 | TC-2 | TC-3 | TC-4 |
|---|---|---|---|---|
| AI is on | Yes | Yes | No | Yes |
| The setting is on | Yes | No | Yes | Yes |
| The AI works | Yes | Not used | Not used | No |
| **Expected result** | AI step runs | AI step does not run | AI step does not run | Recipe is kept as imported |

### Branch coverage

Branch coverage is measured when the unit tests are run, for the tested functions only. It shows which if and else paths were
not reached.

## Integration and system level

| Scenario | Technique | Justification |
|---|---|---|
| S1-API3 Refused sign-ups | Decision table testing | Invite, username and passwords decide the result together |
| S2-API4 Photo upload | Equivalence partitioning | Files are either supported photos or not |
| S3-API1 Parse, save, read back | Use case testing | The steps follow each other, and the data must stay the same |
| S4-API2 Random dish follows the rules | Decision table testing | The day and the rule decide the result together |
| S1-PLW3 Sign-up with mistakes | Use case testing; equivalence partitioning | One form, with one kind of mistake per case |
| S2-PLW1 Create a recipe by hand | Use case testing | A complete user task |
| S2-PLW3 Import from a website link | Use case testing | A complete user task, with two exceptions |
| S3-PLW1 Review parsed ingredients | Use case testing | A complete user task |
| S4-PLW2 Serving size to shopping list | Use case testing | A complete user task over two pages |

## Manual testing

The five manual scenarios use **experience-based testing**. The listed test cases are **error guessing**: they try situations
where mistakes are likely, such as the same recipe in two tabs. After that, the tester explores freely with a goal and a time
limit (**exploratory testing**), because a person notices unclear messages and AI mistakes that a script does not.
