# Test Cases: Bryan Alexander Widjaja

**System under test:** Mealie `v3.32.0`, **Version:** 1.1, **Date:** 2026-12-16

**Status values:** Not run, Passed, Failed, Blocked. The actual result is filled in after the test is run.

| ID | Name | Test Scenario | Level | Test cases |
|---|---|---|---|---|
| [S1-UB4](#s1-ub4-passwords-match) | Passwords match | Verify that a sign-up is accepted only when the password and its confirmation are exactly the same, including capital letters and spaces. | Unit, backend | 4 |
| [S2-UB4](#s2-ub4-ingredient-amount) | Ingredient amount | Verify that an ingredient amount is kept as entered up to 3 decimals, is rounded after that, may be empty, and cannot be negative. | Unit, backend | 7 |
| [S3-UB2](#s3-ub2-text-in-brackets) | Text in brackets | Verify that the Brute Parser moves text in brackets to the note and still reads the right amount, unit and food, wherever the brackets are. | Unit, backend | 5 |
| [S4-UF6](#s4-uf6-planner-rules) | Planner rules | Verify that a planner rule is used only for meals on its own day and meal type, that a rule for any day always counts, and that a whole-week meal ignores rules for one day. | Unit, frontend | 6 |
| [S5-UB5](#s5-ub5-ai-confidence) | AI confidence | Verify that Mealie gives an AI result full confidence when it matches the original ingredient text, and a lower score when the amount, note or food is wrong or missing. | Unit, backend | 5 |
| [S2-API4](#s2-api4-photo-upload) | Photo upload | Verify that the server saves a supported photo to a recipe, refuses files that are not photos even when they are renamed, and keeps the earlier photo after a refusal. | Integration, API | 5 |
| [S2-PLW3](#s2-plw3-import-from-a-website-link) | Import from a website link | Verify that a user can import a recipe by pasting a website link, and gets a clear message when the page has no recipe or the link is incomplete. | System, Playwright | 3 |
| [S1-MAN1](#s1-man1-account-setup) | Account Setup | Verify by hand that a new user can complete the setup wizard and the sign-up form, also when going back, using unusual names or reusing an invite. | System, manual | 6 |
| **Total** | **8 scenarios** | | | **41** |

---

## S1-UB4 Passwords match

| Field | Details |
|---|---|
| **Big scenario** | [S1 Account Setup](test-scenarios.md#s1-account-setup) |
| **Level** | Unit, backend |
| **Test technique** | Equivalence partitioning |
| **Feature** | Sign-up |
| **Test scenario** | Verify that a sign-up is accepted only when the password and its confirmation are exactly the same, including capital letters and spaces. |
| **Preconditions** | All other sign-up details are valid. |
| **Test steps** | 1. Create a sign-up with both passwords.<br>2. Check whether it is accepted. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The message "Password must match" on the form |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S1-UB4-TC-1 | Same passwords | Positive | `Nasi1234` and `Nasi1234` | Accepted. | Accepted: the sign-up is created with both passwords. | Passed |
| S1-UB4-TC-2 | Different passwords | Negative | `Nasi1234` and `Nasi12345` | Refused. | Refused: `ValidationError`, "passwords do not match" on `password_confirm`. | Passed |
| S1-UB4-TC-3 | Different capital letters | Negative | `Nasi1234` and `nasi1234` | Refused. | Refused: `ValidationError`, "passwords do not match" on `password_confirm`. | Passed |
| S1-UB4-TC-4 | Extra space at the end | Negative | `Nasi1234` and the same with a space after it | Refused. | Refused: `ValidationError`, "passwords do not match" on `password_confirm`. | Passed |

```bash
npm.cmd run test:unit:backend -- -k s1_ub4
```

---

## S2-UB4 Ingredient amount

| Field | Details |
|---|---|
| **Big scenario** | [S2 Create and Import Recipe](test-scenarios.md#s2-create-and-import-recipe) |
| **Level** | Unit, backend |
| **Test technique** | Equivalence partitioning; boundary value analysis |
| **Feature** | Recipe ingredients |
| **Test scenario** | Verify that an ingredient amount is kept as entered up to 3 decimals, is rounded after that, may be empty, and cannot be negative. |
| **Preconditions** | None. |
| **Test steps** | 1. Create an ingredient with the amount.<br>2. Read the amount that is kept. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The amount field on the recipe page |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S2-UB4-TC-1 | Whole number | Positive | `2` | 2 is kept. | Accepted: `2` is kept. | Passed |
| S2-UB4-TC-2 | Decimal | Positive | `1.5` | 1.5 is kept. | Accepted: `1.5` is kept. | Passed |
| S2-UB4-TC-3 | More than 3 decimals | Positive | `1.2346` | Rounded to 1.235. | Accepted: `1.2346` is rounded to `1.235`. | Passed |
| S2-UB4-TC-4 | Empty | Positive | Empty | Kept as no amount, without an error. | Accepted as no amount (`None`), without an error. | Passed |
| S2-UB4-TC-5 | Negative number | Negative | `-1` | Refused. | `-1` is accepted by the server. Test bug: the recipe page blocks negative amounts, not the server, so the expected result was set at the wrong level. | Failed |
| S2-UB4-TC-6 | Zero | Positive | `0` | 0 is kept. | Accepted: `0` is kept. | Passed |
| S2-UB4-TC-7 | Exactly 3 decimals | Positive | `1.234` | 1.234 is kept. | Accepted: `1.234` is kept. | Passed |

```bash
npm.cmd run test:unit:backend -- -k s2_ub4
```

---

## S3-UB2 Text in brackets

| Field | Details |
|---|---|
| **Big scenario** | [S3 Edit and Parse Recipe](test-scenarios.md#s3-edit-and-parse-recipe) |
| **Level** | Unit, backend |
| **Test technique** | Equivalence partitioning |
| **Feature** | Brute Parser |
| **Test scenario** | Verify that the Brute Parser moves text in brackets to the note and still reads the right amount, unit and food, wherever the brackets are. |
| **Preconditions** | The Brute Parser is used. |
| **Test steps** | 1. Give the parser the ingredient text.<br>2. Read the amount, unit, food and note. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The meaning of the ingredient text |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S3-UB2-TC-1 | Brackets at the end | Positive | `1 onion (chopped)` | Amount 1, food "onion", note "chopped". | Parsed as amount 1, unit empty, food "onion", note "chopped". | Passed |
| S3-UB2-TC-2 | Brackets after the unit | Positive | `2 cups (500 ml) milk` | Amount 2, unit "cups", food "milk", note "500 ml". | Parsed as amount 2, unit "cups", food "milk", note "500 ml". | Passed |
| S3-UB2-TC-3 | Size between unit and food | Positive | `1 can (400 g) tomatoes` | Amount 1, unit "can", food "tomatoes", note "400 g". | Parsed as amount 1, unit "can", food "(400 g) tomatoes", note empty; the brackets stay in the food. | Failed |
| S3-UB2-TC-4 | Size before the unit | Positive | `1 (400 g) can tomatoes` | Amount 1, unit "can", food "tomatoes", note "400 g". | Parsed as amount 1, unit "(400", food "g) can tomatoes", note empty; the unit and food are split wrongly. | Failed |
| S3-UB2-TC-5 | Two pairs of brackets | Positive | `1 cup butter (cold) (cubed)` | Amount 1, unit "cup", food "butter"; both remarks are in the note. | Parsed as amount 1, unit "cup", food "butter (cold)", note "cubed"; the first remark stays in the food. | Failed |

```bash
npm.cmd run test:unit:backend -- -k s3_ub2
```

---

## S4-UF6 Planner rules

| Field | Details |
|---|---|
| **Big scenario** | [S4 Meal Plan and Shopping List](test-scenarios.md#s4-meal-plan-and-shopping-list) |
| **Level** | Unit, frontend |
| **Test technique** | Decision table testing |
| **Feature** | Meal planner |
| **Test scenario** | Verify that a planner rule is used only for meals on its own day and meal type, that a rule for any day always counts, and that a whole-week meal ignores rules for one day. |
| **Preconditions** | None. |
| **Test steps** | 1. Set the rules.<br>2. Ask which rules apply to the meal. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The day and meal type chosen in the rule |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S4-UF6-TC-1 | Right day and meal | Positive | Rule: Monday dinner; meal: Monday dinner | The rule applies. | The Monday dinner rule applies. | Passed |
| S4-UF6-TC-2 | Another day | Negative | Rule: Monday dinner; meal: Tuesday dinner | The rule does not apply. | The rule does not apply. | Passed |
| S4-UF6-TC-3 | Another meal | Negative | Rule: Monday dinner; meal: Monday lunch | The rule does not apply. | The rule does not apply. | Passed |
| S4-UF6-TC-4 | Rule for any day | Positive | Rule: any day, dinner; meal: Tuesday dinner | The rule applies. | The any-day dinner rule applies. | Passed |
| S4-UF6-TC-5 | Two rules together | Positive | Rules: Monday dinner, and any day; meal: Monday dinner | Both rules apply. | Both rules apply. | Passed |
| S4-UF6-TC-6 | Meal for the whole week | Positive | Rules: Monday dinner, and any day; meal: dinner for the whole week | Only the rule for any day applies. | Only the any-day dinner rule applies. | Passed |

```bash
npm.cmd run test:unit -- s4-uf6
```

---

## S5-UB5 AI confidence

| Field | Details |
|---|---|
| **Big scenario** | [S5 AI Features](test-scenarios.md#s5-ai-features) |
| **Level** | Unit, backend |
| **Test technique** | Equivalence partitioning |
| **Feature** | AI Parser |
| **Test scenario** | Verify that Mealie gives an AI result full confidence when it matches the original ingredient text, and a lower score when the amount, note or food is wrong or missing. |
| **Preconditions** | The AI result is provided by a stand-in. |
| **Test steps** | 1. Give the scorer the text and the AI result.<br>2. Read the confidence score. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The original ingredient text |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S5-UB5-TC-1 | Right result | Positive | Text: `2 cups flour`; result: 2, cups, flour | Full confidence. | - | Not run |
| S5-UB5-TC-2 | Wrong amount | Negative | Text: `2 cups flour`; result: 3, cups, flour | Lower than for the right result. | - | Not run |
| S5-UB5-TC-3 | Made-up note | Negative | Text: `2 cups flour`; result: 2, cups, flour, note "organic" | Lower than for the right result. | - | Not run |
| S5-UB5-TC-4 | Missing food | Negative | Text: `2 cups flour`; result: 2, cups, no food | Lower than for the right result. | - | Not run |
| S5-UB5-TC-5 | Ingredient without a unit | Positive | Text: `2 eggs`; result: 2, eggs | Not lowered for the missing unit. | - | Not run |

---

## S2-API4 Photo upload

| Field | Details |
|---|---|
| **Big scenario** | [S2 Create and Import Recipe](test-scenarios.md#s2-create-and-import-recipe) |
| **Level** | Integration, API |
| **Test technique** | Equivalence partitioning |
| **Feature** | Recipe photo |
| **Test scenario** | Verify that the server saves a supported photo to a recipe, refuses files that are not photos even when they are renamed, and keeps the earlier photo after a refusal. |
| **Preconditions** | - The user is logged in.<br>- A recipe exists.<br>- The test cases run in order, because later ones use earlier results. |
| **Postconditions** | The recipe has the last accepted photo. |
| **Expectation based on** | The supported photo types in Mealie |

| Test Case ID | Test case | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S2-API4-TC-1 | JPG photo | Positive | Upload a JPG photo to the recipe. | Accepted (200); the photo can be opened. | - | Not run |
| S2-API4-TC-2 | File ending in capital letters | Positive | Upload a photo with the file type `JPG`. | Accepted (200). | - | Not run |
| S2-API4-TC-3 | PDF file | Negative | Upload a PDF. | Refused (400), with the supported types in the message. | - | Not run |
| S2-API4-TC-4 | Text file renamed to a photo | Negative | Rename a text file to `photo.jpg` and upload it. | Refused (400). | - | Not run |
| S2-API4-TC-5 | Earlier photo is kept | Positive | After the refused uploads, read the recipe again. | The last accepted photo is still there. | - | Not run |

---

## S2-PLW3 Import from a website link

| Field | Details |
|---|---|
| **Big scenario** | [S2 Create and Import Recipe](test-scenarios.md#s2-create-and-import-recipe) |
| **Level** | System, Playwright |
| **Test technique** | Use case testing |
| **Feature** | Import from a link |
| **Test scenario** | Verify that a user can import a recipe by pasting a website link, and gets a clear message when the page has no recipe or the link is incomplete. |
| **Preconditions** | - The user is logged in, and AI is off.<br>- Internet is available.<br>- "Parse recipe ingredients after import" is off. |
| **Postconditions** | Only the recipe from the first page is saved. |
| **Expectation based on** | The recipe on the website and the messages on the page |

| Test Case ID | Test case | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S2-PLW3-TC-1 | Page with a recipe | Positive | 1. Paste the link of a public recipe.<br>2. Select "Create". | The recipe opens; name, ingredients and steps match the website. | - | Not run |
| S2-PLW3-TC-2 | Page without a recipe | Negative | 1. Paste `https://example.com`, a page that has no recipe.<br>2. Select "Create". | A clear error is shown, and no recipe is created. | - | Not run |
| S2-PLW3-TC-3 | Incomplete link | Negative | 1. Enter `example.com/nasi-goreng`.<br>2. Select "Create". | "Must Be A Valid URL" is shown, and nothing is imported. | - | Not run |

---

## S1-MAN1 Account Setup

| Field | Details |
|---|---|
| **Big scenario** | [S1 Account Setup](test-scenarios.md#s1-account-setup) |
| **Level** | System, manual |
| **Test technique** | Experience-based: error guessing (test cases) and exploratory testing (exploring goal) |
| **Feature** | Setup wizard and sign-up |
| **Test scenario** | Verify by hand that a new user can complete the setup wizard and the sign-up form, also when going back, using unusual names or reusing an invite. |
| **Preconditions** | - A fresh Mealie for the wizard.<br>- An invite link for the sign-up form. |
| **Postconditions** | The new accounts exist and can log in. No half-finished account is left. |
| **Exploring goal** | Try to get stuck, or to create an account with wrong details. Time: 30 minutes, after the test cases. |
| **Expectation based on** | What a user would expect from the page and its messages |

| Test Case ID | Test case | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S1-MAN1-TC-1 | Complete the wizard | Positive | 1. Log in with the default account.<br>2. Fill in every step and skip AI.<br>3. Log out, then log in with the new details. | The new details work, and the default login no longer does. | - | Not run |
| S1-MAN1-TC-2 | Go back and forth in the wizard | Positive | Fill in a step, go on, then go back. | The entered details are still there. | - | Not run |
| S1-MAN1-TC-3 | Emoji in the name | Positive | Sign up with the full name `Budi` followed by an emoji. | The full name is saved and shown with the emoji, or refused with a clear message. | - | Not run |
| S1-MAN1-TC-4 | Very long name | Positive | Sign up with a full name of 200 characters. | The full name is saved in full, or refused with a clear message. | - | Not run |
| S1-MAN1-TC-5 | Browser back button | Negative | 1. Fill in the sign-up form.<br>2. Use the browser back button, then return. | No half-finished account is created, and the user can continue. | - | Not run |
| S1-MAN1-TC-6 | Invite used twice | Negative | 1. Sign up with an invite for one person.<br>2. Use the same invite again. | The second sign-up is refused with a clear message. | - | Not run |
