# Test Cases: Jessen Prawira Kwee

**System under test:** Mealie `v3.32.0`, **Version:** 1.1, **Date:** 2026-12-16

**Status values:** Not run, Passed, Failed, Blocked. The actual result is filled in after the test is run.

| ID | Name | Test scenario | Level | Test cases |
|---|---|---|---|---|
| [S1-UF2](#s1-uf2-email-format) | Email format | Verify that the sign-up form accepts an email only when it has a complete format (name, @, domain and ending), and shows a message for any other text. | Unit, frontend | 6 |
| [S2-UF8](#s2-uf8-website-link) | Website link | Verify that the import page accepts only a full website link that starts with http or https, and shows a message for any other text. | Unit, frontend | 6 |
| [S3-UB10](#s3-ub10-comments) | Comments | Verify that a comment is accepted only when it has real text, that spaces around it are removed, and that a long comment is kept in full. | Unit, backend | 5 |
| [S4-UF12](#s4-uf12-create-a-list) | Create a list | Verify that a shopping list is created only when it has a name, that spaces around the name are removed, and that a failed try shows an error. | Unit, frontend | 5 |
| [S5-UB8](#s5-ub8-very-long-text) | Very long text | Verify that text of up to 100,000 characters is sent to the AI unchanged, that longer text is cut and marked, and that a short text next to a long page is kept in full. | Unit, backend | 4 |
| [S3-API1](#s3-api1-parse-save-read-back) | Parse, save, read back | Verify that both non-AI parsers split the same ingredients into the right amount, unit and food through the API, and that the result is unchanged after saving it in a recipe. | Integration, API | 4 |
| [S4-PLW2](#s4-plw2-serving-size-to-shopping-list) | Serving size to shopping list | Verify that when a user changes the serving size of a recipe, all ingredient amounts change with it, both on the recipe page and on the shopping list. | System, Playwright | 3 |
| [S4-MAN1](#s4-man1-meal-plan-and-shopping-list) | Meal Plan and Shopping List | Verify by hand that a user can plan a week, move meals, change serving sizes and shop from the list, also on a small screen, without the plan and the list disagreeing. | System, manual | 6 |
| **Total** | **8 scenarios** | | | **39** |

---

## S1-UF2 Email format

| Field | Details |
|---|---|
| **Big scenario** | [S1 Account Setup](test-scenarios.md#s1-account-setup) |
| **Level** | Unit, frontend |
| **Test technique** | Equivalence partitioning |
| **Feature** | Sign-up form |
| **Test scenario** | Verify that the sign-up form accepts an email only when it has a complete format (name, @, domain and ending), and shows a message for any other text. |
| **Preconditions** | None. |
| **Test steps** | 1. Give the email field a value.<br>2. Check whether it is accepted. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The message "Email Must Be Valid" on the form |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S1-UF2-TC-1 | Normal email | Positive | `new.user@example.com` | Accepted, without a message. | Accepted, without a message. | Passed |
| S1-UF2-TC-2 | Plus sign and country ending | Positive | `new.user+test@example.co.id` | Accepted, without a message. | Accepted, without a message. | Passed |
| S1-UF2-TC-3 | Missing @ | Negative | `new.user.example.com` | Refused, with the message "Email Must Be Valid". | Refused, with the message "Email Must Be Valid". | Passed |
| S1-UF2-TC-4 | Missing ending | Negative | `new.user@example` | Refused, with the message "Email Must Be Valid". | Refused, with the message "Email Must Be Valid". | Passed |
| S1-UF2-TC-5 | Contains a space | Negative | `new user@example.com` | Refused, with the message "Email Must Be Valid". | Refused, with the message "Email Must Be Valid". | Passed |
| S1-UF2-TC-6 | Two @ signs | Negative | `new@user@example.com` | Refused, with the message "Email Must Be Valid". | Refused, with the message "Email Must Be Valid". | Passed |

```bash
npm.cmd run test:unit -- s1-uf2
```

---

## S2-UF8 Website link

| Field | Details |
|---|---|
| **Big scenario** | [S2 Create and Import Recipe](test-scenarios.md#s2-create-and-import-recipe) |
| **Level** | Unit, frontend |
| **Test technique** | Equivalence partitioning |
| **Feature** | Import from a link |
| **Test scenario** | Verify that the import page accepts only a full website link that starts with http or https, and shows a message for any other text. |
| **Preconditions** | None. |
| **Test steps** | 1. Give the link field a value.<br>2. Check whether it is accepted. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The message "Must Be A Valid URL" on the import page |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S2-UF8-TC-1 | Link with https | Positive | `https://example.com/nasi-goreng` | Accepted, without a message. | Accepted, without a message. | Passed |
| S2-UF8-TC-2 | Link with http | Positive | `http://example.com/nasi-goreng` | Accepted, without a message. | Accepted, without a message. | Passed |
| S2-UF8-TC-3 | Without http or https | Negative | `example.com/nasi-goreng` | Refused, with the message "Must Be A Valid URL". | Refused, with the message "Must Be A Valid URL". | Passed |
| S2-UF8-TC-4 | Another kind of link | Negative | `ftp://example.com/nasi-goreng` | Refused, with the message "Must Be A Valid URL". | Refused, with the message "Must Be A Valid URL". | Passed |
| S2-UF8-TC-5 | No link at all | Negative | `nasi goreng` | Refused, with the message "Must Be A Valid URL". | Refused, with the message "Must Be A Valid URL". | Passed |
| S2-UF8-TC-6 | Spaces before and after the link | Positive | A valid link with a space on both sides | Accepted, without a message. | Accepted, without a message. | Passed |

```bash
npm.cmd run test:unit -- s2-uf8
```

---

## S3-UB10 Comments

| Field | Details |
|---|---|
| **Big scenario** | [S3 Edit and Parse Recipe](test-scenarios.md#s3-edit-and-parse-recipe) |
| **Level** | Unit, backend |
| **Test technique** | Equivalence partitioning |
| **Feature** | Recipe comments |
| **Test scenario** | Verify that a comment is accepted only when it has real text, that spaces around it are removed, and that a long comment is kept in full. |
| **Preconditions** | None. |
| **Test steps** | 1. Create a comment with the text.<br>2. Check whether it is accepted, and the kept text. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The comment box, which needs text before it can be sent |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S3-UB10-TC-1 | Normal comment | Positive | `Enak sekali!` | Accepted. | Accepted. | Passed |
| S3-UB10-TC-2 | Empty comment | Negative | Empty | Refused. | Refused. | Passed |
| S3-UB10-TC-3 | Only spaces | Negative | Three spaces | Refused. | Refused. | Passed |
| S3-UB10-TC-4 | Spaces around the text | Positive | `Enak!` with a space on both sides | Accepted; saved as `Enak!`. | Accepted; saved as `Enak!`. | Passed |
| S3-UB10-TC-5 | Very long comment | Positive | A text of 5,000 characters | Accepted; the full text is kept. | Accepted; the full text is kept. | Passed |

```bash
npm.cmd run test:unit:backend -- -k s3_ub10
```

---

## S4-UF12 Create a list

| Field | Details |
|---|---|
| **Big scenario** | [S4 Meal Plan and Shopping List](test-scenarios.md#s4-meal-plan-and-shopping-list) |
| **Level** | Unit, frontend |
| **Test technique** | Equivalence partitioning |
| **Feature** | Shopping lists |
| **Test scenario** | Verify that a shopping list is created only when it has a name, that spaces around the name are removed, and that a failed try shows an error. |
| **Preconditions** | The server is replaced by a stand-in. |
| **Test steps** | 1. Enter the name.<br>2. Create the list.<br>3. Check the result. |
| **Postconditions** | Only lists with a name are created. |
| **Expectation based on** | The "New List" form |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S4-UF12-TC-1 | Normal name | Positive | `Weekly groceries` | The list is created with that name. | The list is created with that name. | Passed |
| S4-UF12-TC-2 | Empty name | Negative | Empty | No list is created. | No list is created. | Passed |
| S4-UF12-TC-3 | Only spaces | Negative | Three spaces | No list is created. | No list is created. | Passed |
| S4-UF12-TC-4 | Spaces around the name | Positive | `Weekly groceries` with a space on both sides | The list is created as `Weekly groceries`. | The list is created as `Weekly groceries`. | Passed |
| S4-UF12-TC-5 | Server error | Negative | `Weekly groceries`; the server gives an error | An error is shown, and the typed name is kept. | An error is shown, and the typed name is kept. | Passed |

```bash
npm.cmd run test:unit -- s4-uf12
```

---

## S5-UB8 Very long text

| Field | Details |
|---|---|
| **Big scenario** | [S5 AI Features](test-scenarios.md#s5-ai-features) |
| **Level** | Unit, backend |
| **Test technique** | Boundary value analysis |
| **Feature** | AI import |
| **Test scenario** | Verify that text of up to 100,000 characters is sent to the AI unchanged, that longer text is cut and marked, and that a short text next to a long page is kept in full. |
| **Preconditions** | None. |
| **Test steps** | 1. Give the function the text.<br>2. Compare the result with the original. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The limit of 100,000 characters in Mealie |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S5-UB8-TC-1 | Just under the limit | Positive | 99,999 characters | The text is unchanged. | The text is unchanged. | Passed |
| S5-UB8-TC-2 | At the limit | Positive | 100,000 characters | The text is unchanged. | The text is unchanged. | Passed |
| S5-UB8-TC-3 | Just over the limit | Negative | 100,001 characters | The first 100,000 characters are kept, and the text is marked as cut. | The first 100,000 characters are kept, and the text is marked as cut. | Passed |
| S5-UB8-TC-4 | Long page with a short text | Positive | A page of 150,000 characters and a pasted text of 500 | The pasted text is kept in full; only the page is cut. | The pasted text is kept in full; only the page is cut. | Passed |

```bash
npm.cmd run test:unit:backend -- -k s5_ub8
```

---

## S3-API1 Parse, save, read back

| Field | Details |
|---|---|
| **Big scenario** | [S3 Edit and Parse Recipe](test-scenarios.md#s3-edit-and-parse-recipe) |
| **Level** | Integration, API |
| **Test technique** | Use case testing |
| **Feature** | Ingredient parser |
| **Test scenario** | Verify that both non-AI parsers split the same ingredients into the right amount, unit and food through the API, and that the result is unchanged after saving it in a recipe. |
| **Preconditions** | - The admin is logged in, and the seed data is loaded.<br>- A recipe exists.<br>- The test cases run in order, because later ones use earlier results. |
| **Test data** | `2 cups flour`, `1/2 cup sugar`, `2 eggs`, `1 can (400 g) tomatoes`, `3 cloves garlic, chopped`. |
| **Postconditions** | The recipe has the five parsed ingredients. |
| **Expectation based on** | The meaning of the ingredient text |

| Test Case ID | Test case | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S3-API1-TC-1 | Natural Language Processor | Positive | Send the five ingredients to this parser. | Accepted (200); the amounts are 2, 0.5, 2, 1 and 3; unit and food are separate. | - | Not run |
| S3-API1-TC-2 | Brute Parser | Positive | Send the same five ingredients to this parser. | Accepted (200); the amounts are 2, 0.5, 2, 1 and 3; unit and food are separate. | - | Not run |
| S3-API1-TC-3 | Save and read back | Positive | 1. Save one of the results in the recipe.<br>2. Read the recipe again. | Accepted (200); every amount, unit, food and note is the same as before saving. | - | Not run |
| S3-API1-TC-4 | Not logged in | Negative | Send the five ingredients without logging in. | Refused (401). | - | Not run |

---

## S4-PLW2 Serving size to shopping list

| Field | Details |
|---|---|
| **Big scenario** | [S4 Meal Plan and Shopping List](test-scenarios.md#s4-meal-plan-and-shopping-list) |
| **Level** | System, Playwright |
| **Test technique** | Use case testing |
| **Feature** | Serving size and shopping list |
| **Test scenario** | Verify that when a user changes the serving size of a recipe, all ingredient amounts change with it, both on the recipe page and on the shopping list. |
| **Preconditions** | - The user is logged in.<br>- A recipe for 2 servings has `200 g rice` and `2 eggs`, already parsed.<br>- The test cases run in order, because later ones use earlier results. |
| **Postconditions** | The list "Test list" exists with the changed amounts. The recipe itself is unchanged. |
| **Expectation based on** | The serving size chosen by the user |

| Test Case ID | Test case | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S4-PLW2-TC-1 | Double the servings | Positive | 1. Open the recipe.<br>2. Change the servings from 2 to 4. | The recipe shows 400 g rice and 4 eggs. | The recipe shows 400 grams rice and 4 eggs. | Passed |
| S4-PLW2-TC-2 | Add to a new list | Positive | 1. With 4 servings, select "Add to List".<br>2. Create the list "Test list" and add the ingredients.<br>3. Open the list. | The list has 400 g rice and 4 eggs. | The list has 400 grams rice and 4 eggs. | Passed |
| S4-PLW2-TC-3 | One and a half times the recipe | Positive | 1. Open the recipe again.<br>2. Change the servings from 2 to 3. | The recipe shows 300 g rice and 3 eggs. | The recipe shows 300 grams rice and 3 eggs. | Passed |

```bash
npm.cmd run test:browser -- s4-plw2
```

---

## S4-MAN1 Meal Plan and Shopping List

| Field | Details |
|---|---|
| **Big scenario** | [S4 Meal Plan and Shopping List](test-scenarios.md#s4-meal-plan-and-shopping-list) |
| **Level** | System, manual |
| **Test technique** | Experience-based: error guessing (test cases) and exploratory testing (exploring goal) |
| **Feature** | Meal planner and shopping lists |
| **Test scenario** | Verify by hand that a user can plan a week, move meals, change serving sizes and shop from the list, also on a small screen, without the plan and the list disagreeing. |
| **Preconditions** | - At least 3 recipes with parsed ingredients exist.<br>- Two shopping lists exist.<br>- AI is off. |
| **Postconditions** | The plan and the list show the same meals and amounts. |
| **Exploring goal** | Try to make the plan and the shopping list disagree. Time: 30 minutes, after the test cases. |
| **Expectation based on** | What a user would expect from the page and its messages |

| Test Case ID | Test case | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S4-MAN1-TC-1 | Plan a week on a small screen | Positive | 1. Open the planner at phone size.<br>2. Add a meal to three different days. | Every button can be reached, and the meals are on the right days. | - | Not run |
| S4-MAN1-TC-2 | Move a meal to another day | Positive | 1. Drag a meal to another day.<br>2. Reload the page. | The meal is still on the new day. | - | Not run |
| S4-MAN1-TC-3 | Add the week to a list | Positive | 1. Plan recipes that share a food.<br>2. Add the whole week to a shopping list. | The list has the ingredients of every planned meal, with the right totals. | - | Not run |
| S4-MAN1-TC-4 | Two meals share a linked recipe | Positive | 1. Plan two recipes that both use the same third recipe.<br>2. Add the day to a list. | The ingredients of the third recipe are counted for both meals. | - | Not run |
| S4-MAN1-TC-5 | Unusual serving sizes | Negative | 1. Change the serving size to `0`, then `0.5`, then `1000`.<br>2. Change it back to the original size. | The amounts stay readable, and the serving size can always be changed back. | - | Not run |
| S4-MAN1-TC-6 | I Made This | Positive | Select "I Made This" on a recipe and save. | "Last Made" shows today, and the timeline has the entry. | - | Not run |
