# Test Cases: Jason Cornelio Effendi

**System under test:** Mealie `v3.32.0`, **Version:** 1.1, **Date:** 2026-12-16

**Status values:** Not run, Passed, Failed, Blocked. The actual result is filled in after the test is run.

| ID | Name | Test scenario | Level | Test cases |
|---|---|---|---|---|
| [S1-UF5](#s1-uf5-password-strength) | Password strength | Verify that the password meter gives a stronger label to longer and more varied passwords, and rates short or common ones as weak. | Unit, frontend | 6 |
| [S2-UF2](#s2-uf2-servings-and-yield) | Servings and yield | Verify that the servings and yield fields keep whole numbers, decimals, zero and empty values as entered, and do not accept a negative number. | Unit, frontend | 6 |
| [S3-UF7](#s3-uf7-create-missing-food) | Create missing food | Verify that a user who reviews an ingredient with an unknown food can create that food once or add it as another name, and sees an error when this is not allowed. | Unit, frontend | 5 |
| [S4-UB7](#s4-ub7-random-dish) | Random dish | Verify that the random dish is always chosen from the recipes that fit the planner rules, and that the user is told when no recipe fits. | Unit, backend | 5 |
| [S5-UB9](#s5-ub9-clean-up-of-normal-imports) | Clean-up of normal imports | Verify that the optional AI step after a normal import runs only when AI and its setting are both on, and that the imported recipe is never lost when the AI fails. | Unit, backend | 4 |
| [S4-API2](#s4-api2-random-dish-follows-the-rules) | Random dish follows the rules | Verify that the server adds a random dish that fits the rule for the chosen day, refuses when no recipe fits, and ignores a rule for another day. | Integration, API | 4 |
| [S1-PLW3](#s1-plw3-sign-up-with-mistakes) | Sign-up with mistakes | Verify that a new user who makes mistakes in the sign-up form sees a clear message for each one, cannot continue until all are fixed, and can then go on. | System, Playwright | 5 |
| [S3-PLW1](#s3-plw1-review-parsed-ingredients) | Review parsed ingredients | Verify that a user can parse a recipe's ingredients in the browser, is asked to review only the uncertain ones, can correct them, and finds the same result after a reload. | System, Playwright | 4 |
| [S3-MAN1](#s3-man1-edit-and-parse-recipe) | Edit and Parse Recipe | Verify by hand that a recipe stays correct when it is parsed in Indonesian, edited in two tabs, locked, commented on, or changed after its steps are linked. | System, manual | 5 |
| [S5-MAN1](#s5-man1-ai-features) | AI Features | Verify by hand that a user can connect an AI provider and import complete recipes from text, a photo and a document, and gets a clear message when there is no recipe to read. | System, manual | 6 |
| **Total** | **10 scenarios** | | | **50** |

---

## S1-UF5 Password strength

| Field | Details |
|---|---|
| **Big scenario** | [S1 Account Setup](test-scenarios.md#s1-account-setup) |
| **Level** | Unit, frontend |
| **Test technique** | Equivalence partitioning |
| **Feature** | Password meter |
| **Test scenario** | Verify that the password meter gives a stronger label to longer and more varied passwords, and rates short or common ones as weak. |
| **Preconditions** | None. |
| **Test steps** | 1. Give the meter a password.<br>2. Read the strength label. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The strength label shown under the password field |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S1-UF5-TC-1 | Too short | Negative | `Ab1!x` | Weak | Weak | Passed |
| S1-UF5-TC-2 | Contains a common word | Negative | `MyPassword123!` | Weak | Weak | Passed |
| S1-UF5-TC-3 | Only lowercase letters | Negative | `abcdefgh` | Weak | Weak | Passed |
| S1-UF5-TC-4 | Letters and digits | Positive | `Nasi1234` | Good | Good | Passed |
| S1-UF5-TC-5 | Longer, with a symbol | Positive | `NasiGoreng88!` | Strong | Strong | Passed |
| S1-UF5-TC-6 | Long, with every kind of character | Positive | `Kopi-Susu_2026-Enak!` | Very Strong | Very Strong | Passed  |

To test: 
```bash
npm.cmd run test:unit -- s1-uf5
```
---
## S2-UF2 Servings and yield

| Field | Details |
|---|---|
| **Big scenario** | [S2 Create and Import Recipe](test-scenarios.md#s2-create-and-import-recipe) |
| **Level** | Unit, frontend |
| **Test technique** | Equivalence partitioning; boundary value analysis |
| **Feature** | Recipe details form |
| **Test scenario** | Verify that the servings and yield fields keep whole numbers, decimals, zero and empty values as entered, and do not accept a negative number. |
| **Preconditions** | The recipe details form is open. |
| **Test steps** | 1. Enter the value.<br>2. Leave the field.<br>3. Read the value that is kept. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The Servings and Yield fields on the recipe page |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S2-UF2-TC-1 | Whole number | Positive | Servings: `4` | 4 is kept. | 4 is kept. | Passed |
| S2-UF2-TC-2 | Decimal | Positive | Servings: `2.5` | 2.5 is kept. | 2.5 is kept. | Passed |
| S2-UF2-TC-3 | Zero | Positive | Servings: `0` | 0 is kept, without an error. | 0 is kept, without an error. | Passed |
| S2-UF2-TC-4 | Empty | Positive | Servings: empty | Treated as not filled in, without an error. | Treated as not filled in, without an error. | Passed |
| S2-UF2-TC-5 | Negative number | Negative | Servings: `-1` | Not accepted. | Not accepted; it becomes 0. | Passed |
| S2-UF2-TC-6 | Yield with text | Positive | Yield: `2`, text: `loaves` | Both are kept as "2 loaves". | Both are kept as "2 loaves". | Passed |

```bash
npm.cmd run test:unit -- s2-uf2
```

---

## S3-UF7 Create missing food

| Field | Details |
|---|---|
| **Big scenario** | [S3 Edit and Parse Recipe](test-scenarios.md#s3-edit-and-parse-recipe) |
| **Level** | Unit, frontend |
| **Test technique** | State transition testing |
| **Feature** | Ingredient review |
| **Test scenario** | Verify that a user who reviews an ingredient with an unknown food can create that food once or add it as another name, and sees an error when this is not allowed. |
| **Preconditions** | - An ingredient has a food that Mealie does not know.<br>- The server is replaced by a stand-in. |
| **Test steps** | 1. Open the review for the ingredient.<br>2. Choose to create the food or add the name.<br>3. Check the ingredient and the message. |
| **Postconditions** | The ingredient is linked to the created or renamed food. After a refusal, it is still marked as missing. |
| **Expectation based on** | The "Create missing food" button in the review |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S3-UF7-TC-1 | New food | Positive | `daun pandan` | The food is created and linked to the ingredient. | The food is created and linked to the ingredient. | Passed |
| S3-UF7-TC-2 | Same missing food twice | Positive | `daun pandan` in two ingredients | The food is created once; both ingredients use it. | The food is created once; both ingredients use it. | Passed |
| S3-UF7-TC-3 | Different capital letters | Positive | `Daun Pandan` and `daun pandan` | The food is created once; both ingredients use it. | The food is created once; both ingredients use it. | Passed |
| S3-UF7-TC-4 | Add as another name | Positive | `daun bawang` for the food "green onion" | The name is added to "green onion"; no new food is created. | The name is added to "green onion"; no new food is created. | Passed |
| S3-UF7-TC-5 | No permission | Negative | The server refuses the new food | An error is shown; the food is still marked as missing. | An error is shown; the food is still marked as missing. | Passed |

```bash 
npm.cmd run test:unit -- s3-uf7
```

---

## S4-UB7 Random dish

| Field | Details |
|---|---|
| **Big scenario** | [S4 Meal Plan and Shopping List](test-scenarios.md#s4-meal-plan-and-shopping-list) |
| **Level** | Unit, backend |
| **Test technique** | Equivalence partitioning |
| **Feature** | Meal planner |
| **Test scenario** | Verify that the random dish is always chosen from the recipes that fit the planner rules, and that the user is told when no recipe fits. |
| **Preconditions** | Recipes and rules are provided by stand-ins. |
| **Test steps** | 1. Set up the recipes and the rule.<br>2. Ask for a random dish.<br>3. Check the returned recipe. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The planner rules set by the user |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S4-UB7-TC-1 | One recipe fits | Positive | Rule: only soup; 1 soup recipe | That recipe is returned. | That recipe is returned. | Passed |
| S4-UB7-TC-2 | Several recipes fit | Positive | Rule: only soup; 3 soup recipes | One of the 3 soup recipes is returned. | One of the 3 soup recipes is returned. | Passed |
| S4-UB7-TC-3 | No recipe fits | Negative | Rule: only soup; no soup recipe | No recipe is returned, and a message says so. | No recipe is returned; the message is "No recipes match your rules". | Passed |
| S4-UB7-TC-4 | No rules | Positive | No rules; 3 recipes | One of the 3 recipes is returned. | One of the 3 recipes is returned. | Passed |
| S4-UB7-TC-5 | Meal for the whole week | Positive | Rule: only soup on Mondays; a whole-week meal | The Monday rule is not used. | The Monday rule is not used. | Passed |

```bash 
npm.cmd run test:unit:backend -- -k s4_ub7
```

---

## S5-UB9 Clean-up of normal imports

| Field | Details |
|---|---|
| **Big scenario** | [S5 AI Features](test-scenarios.md#s5-ai-features) |
| **Level** | Unit, backend |
| **Test technique** | Decision table testing |
| **Feature** | AI import |
| **Test scenario** | Verify that the optional AI step after a normal import runs only when AI and its setting are both on, and that the imported recipe is never lost when the AI fails. |
| **Preconditions** | - A normal import has produced a recipe.<br>- The AI is replaced by a stand-in. |
| **Test steps** | 1. Set the provider and the setting.<br>2. Run the import.<br>3. Check whether the AI step ran, and the recipe. |
| **Postconditions** | The imported recipe is available, with or without the AI changes. |
| **Expectation based on** | The "Enrich Non-AI Imports" setting |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S5-UB9-TC-1 | AI on, clean-up on | Positive | Main provider set; setting on | The AI step runs, and the recipe is returned. | The AI step runs, and the recipe is returned. | Passed |
| S5-UB9-TC-2 | AI on, clean-up off | Positive | Main provider set; setting off | The AI step does not run; the recipe is unchanged. | The AI step does not run; the recipe is unchanged. | Passed |
| S5-UB9-TC-3 | AI off | Negative | No main provider; setting on | The AI step does not run; the recipe is unchanged. | The AI step does not run; the recipe is unchanged. | Passed |
| S5-UB9-TC-4 | AI fails | Negative | Main provider set; setting on; the AI gives an error | The recipe is kept as it was imported. | The recipe is kept as it was imported. | Passed |

```bash 
npm.cmd run test:unit:backend -- -k s5_ub9
```

---

## S4-API2 Random dish follows the rules

| Field | Details |
|---|---|
| **Big scenario** | [S4 Meal Plan and Shopping List](test-scenarios.md#s4-meal-plan-and-shopping-list) |
| **Level** | Integration, API |
| **Test technique** | Decision table testing |
| **Feature** | Meal planner |
| **Test scenario** | Verify that the server adds a random dish that fits the rule for the chosen day, refuses when no recipe fits, and ignores a rule for another day. |
| **Preconditions** | - The admin is logged in.<br>- One recipe has the tag "soup"; two recipes do not.<br>- No recipe has the tag "dessert".<br>- The test cases run in order, because later ones use earlier results. |
| **Postconditions** | The accepted dishes are in the meal plan. Delete them and the rules after the test. |
| **Expectation based on** | The planner rules set by the user |

| Test Case ID | Test case | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S4-API2-TC-1 | Rule is followed | Positive | 1. Create the rule "only soup on Mondays".<br>2. Ask for a random dish for a Monday, 5 times. | Accepted (200) each time; every dish has the tag "soup". | Accepted (200) each time; every dish has the tag "soup". | Passed |
| S4-API2-TC-2 | No recipe fits the rule | Negative | 1. Create the rule "only dessert on Tuesdays".<br>2. Ask for a random dish for a Tuesday. | Refused (404), with a message that no recipe fits. | Refused (404), with a message that no recipe fits. | Passed |
| S4-API2-TC-3 | Rule is for another day | Positive | 1. Keep the rule "only dessert on Tuesdays".<br>2. Ask for a random dish for a Wednesday. | Accepted (200); a dish is returned. | Accepted (200); a dish is returned. | Passed |
| S4-API2-TC-4 | Not logged in | Negative | Ask for a random dish without logging in. | Refused (401). | Refused (401). | Passed |

Import `src/jce/s4-api2-random-dish.postman_collection.json` into Postman and run the collection.

---

## S1-PLW3 Sign-up with mistakes

| Field | Details |
|---|---|
| **Big scenario** | [S1 Account Setup](test-scenarios.md#s1-account-setup) |
| **Level** | System, Playwright |
| **Test technique** | Use case testing; equivalence partitioning |
| **Feature** | Sign-up form |
| **Test scenario** | Verify that a new user who makes mistakes in the sign-up form sees a clear message for each one, cannot continue until all are fixed, and can then go on. |
| **Preconditions** | - The admin has made an invite link.<br>- The browser has no Mealie login.<br>- The test cases run in order, because later ones use earlier results. |
| **Postconditions** | The user is on the confirmation page. No account is created yet. |
| **Expectation based on** | The messages shown under each field |

| Test Case ID | Test case | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S1-PLW3-TC-1 | Empty fields | Negative | 1. Open the invite link.<br>2. Click into each field and leave it empty. | Each required field shows "This Field is Required"; "Next" is off. | Each required field shows "This Field is Required"; "Next" is off. | Passed |
| S1-PLW3-TC-2 | Wrong email | Negative | Fill in the form correctly, except for the email: `new.user.example.com`. | "Email Must Be Valid" is shown; "Next" is off. | "Email Must Be Valid" is shown; "Next" is off. | Passed |
| S1-PLW3-TC-3 | Password too short | Negative | Fill in the form correctly, except for both passwords: `Nasi123`. | "Must Be At Least 8 Characters" is shown; "Next" is off. | "Must Be At Least 8 Characters" is shown; "Next" is off. | Passed |
| S1-PLW3-TC-4 | Different passwords | Negative | Fill in the form correctly, except for the confirmation: `Nasi12345` instead of `Nasi1234`. | "Password must match" is shown; "Next" is off. | "Password must match" is shown; "Next" is off. | Passed |
| S1-PLW3-TC-5 | Everything corrected | Positive | 1. Correct every field.<br>2. Select "Next". | No messages are left; the confirmation page shows the entered details. | No messages are left; the confirmation page shows the entered details. | Passed |

```bash
npm.cmd run test:browser -- s1-plw3
``` 
Additional command to run the .env for playwright tests:
```bash
Copy-Item tools\.env.example tools\.env 
```

---

## S3-PLW1 Review parsed ingredients

| Field | Details |
|---|---|
| **Big scenario** | [S3 Edit and Parse Recipe](test-scenarios.md#s3-edit-and-parse-recipe) |
| **Level** | System, Playwright |
| **Test technique** | Use case testing |
| **Feature** | Ingredient parser |
| **Test scenario** | Verify that a user can parse a recipe's ingredients in the browser, is asked to review only the uncertain ones, can correct them, and finds the same result after a reload. |
| **Preconditions** | - The admin is logged in, and AI is off.<br>- A recipe has these ingredients as plain text: `2 cups flour`, `1/2 cup sugar`, `3 tbsp daun pandan`.<br>- The test cases run in order, because later ones use earlier results. |
| **Postconditions** | The recipe has three parsed ingredients, and the food "daun pandan" exists. |
| **Expectation based on** | The ingredient review on the recipe page |

| Test Case ID | Test case | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S3-PLW1-TC-1 | Only uncertain ingredients need a review | Positive | 1. Open the recipe in edit mode.<br>2. Parse the ingredients. | `daun pandan` asks for a review; flour and sugar do not. | `daun pandan` asks for a review; flour and sugar do not. | Passed |
| S3-PLW1-TC-2 | Create the missing food | Positive | In the review, choose "Create missing food". | The food is created and no longer marked as missing. | The food is created and no longer marked as missing. | Passed |
| S3-PLW1-TC-3 | Correct an amount | Positive | 1. Change the amount of `daun pandan` from 3 to 2.<br>2. Finish the review. | The final overview shows 2 tbsp daun pandan. | The final overview shows 2 tbsp daun pandan. | Passed |
| S3-PLW1-TC-4 | Save and reload | Positive | 1. Save the recipe.<br>2. Reload the page. | Amount, unit and food are separate and unchanged for all three ingredients. | Amount, unit and food are separate and unchanged for all three ingredients. | Passed |

```bash
npm.cmd run test:browser -- s3-plw1
```
Additionally to run all Playwright test:
```bash
npm.cmd run test:browser -- jce
```

---

## S3-MAN1 Edit and Parse Recipe

| Field | Details |
|---|---|
| **Big scenario** | [S3 Edit and Parse Recipe](test-scenarios.md#s3-edit-and-parse-recipe) |
| **Level** | System, manual |
| **Test technique** | Experience-based: error guessing (test cases) and exploratory testing (exploring goal) |
| **Feature** | Recipe page |
| **Test scenario** | Verify by hand that a recipe stays correct when it is parsed in Indonesian, edited in two tabs, locked, commented on, or changed after its steps are linked. |
| **Preconditions** | - A recipe with plain text ingredients exists.<br>- AI is off.<br>- A second account exists that is not an admin. |
| **Postconditions** | The recipe is complete and unlocked, and the test comment is deleted. |
| **Exploring goal** | Try to make the recipe lose or mix up data. Time: 30 minutes, after the test cases. |
| **Expectation based on** | What a user would expect from the page and its messages |

| Test Case ID | Test case | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S3-MAN1-TC-1 | Ingredients in Indonesian | Positive | Parse `2 siung bawang putih` with both non-AI parsers. | No text is lost; uncertain parts ask for a review. | - | Not run |
| S3-MAN1-TC-2 | Same recipe in two tabs | Negative | 1. Open the same recipe in two tabs.<br>2. Change and save it in the first tab, then in the second. | No change is lost without a warning. | - | Not run |
| S3-MAN1-TC-3 | Locked recipe | Negative | 1. Lock the recipe as its owner.<br>2. Open it with the second account. | The second account cannot edit it. | - | Not run |
| S3-MAN1-TC-4 | Comments | Positive | 1. Add a comment with the second account.<br>2. Reload, then delete the comment. | The comment shows the writer's name, and is gone after deleting. | - | Not run |
| S3-MAN1-TC-5 | Remove an ingredient used in a step | Positive | 1. Link an ingredient to a step.<br>2. Delete the ingredient and save. | The recipe is saved, and the step is still readable. | - | Not run |

---

## S5-MAN1 AI Features

| Field | Details |
|---|---|
| **Big scenario** | [S5 AI Features](test-scenarios.md#s5-ai-features) |
| **Level** | System, manual |
| **Test technique** | Experience-based: error guessing (test cases) and exploratory testing (exploring goal) |
| **Feature** | AI import and AI Parser |
| **Test scenario** | Verify by hand that a user can connect an AI provider and import complete recipes from text, a photo and a document, and gets a clear message when there is no recipe to read. |
| **Preconditions** | - S1 to S4 are done.<br>- An AI provider, its key and internet are available.<br>- The test cases run in order, because later ones use earlier results. |
| **Postconditions** | The imported recipes are saved. The AI provider is removed, so AI is off again. |
| **Exploring goal** | Try blurry and handwritten recipes. Remove the provider afterwards. Time: 30 minutes, after the test cases. |
| **Expectation based on** | What a user would expect from the page and its messages |

| Test Case ID | Test case | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S5-MAN1-TC-1 | Connect a provider | Positive | 1. Fill in the provider form.<br>2. Select "Test Connection", then save it as the main provider. | The test succeeds, and "Import with AI" is available. | - | Not run |
| S5-MAN1-TC-2 | Import from text | Positive | Paste a recipe as plain text and import it. | The recipe has a name, ingredients and steps that match the text. | - | Not run |
| S5-MAN1-TC-3 | Import from a photo | Positive | 1. Set a provider for images.<br>2. Import a clear photo of a recipe. | The recipe has a name, ingredients and steps that match the photo. | - | Not run |
| S5-MAN1-TC-4 | Import from a document | Positive | Import a recipe as a PDF. | The recipe has a name, ingredients and steps that match the document. | - | Not run |
| S5-MAN1-TC-5 | Photo without a recipe | Negative | Import a photo that shows no recipe. | A clear message is shown, and no made-up recipe is saved. | - | Not run |
| S5-MAN1-TC-6 | AI Parser | Positive | Parse five ingredients with the AI Parser. | Amount, unit and food are right; uncertain ones ask for a review. | - | Not run |
