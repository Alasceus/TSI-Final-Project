# Test Scenarios

**System under test:** Mealie `v3.32.0`, **Version:** 1.1, **Date:** 2026-12-16

The approach, test levels and work split are in [`README.md`](README.md). The test cases are in one file per tester; select an
ID to open its test cases.

| ID | Big scenario | Unit | API | Playwright | Manual |
|---|---|---|---|---|---|
| [S1](#s1-account-setup) | Account Setup | BAW, JCE, JPK, WRP | WRP | JCE | BAW |
| [S2](#s2-create-and-import-recipe) | Create and Import Recipe | BAW, JCE, JPK, WRP | BAW | WRP, BAW | WRP |
| [S3](#s3-edit-and-parse-recipe) | Edit and Parse Recipe | BAW, JCE, JPK, WRP | JPK | JCE | JCE |
| [S4](#s4-meal-plan-and-shopping-list) | Meal Plan and Shopping List | BAW, JCE, JPK, WRP | JCE | JPK | JPK |
| [S5](#s5-ai-features) | AI Features | BAW, JCE, JPK, WRP | - | - | JCE |

---

## S1 Account Setup

| Field | Details |
|---|---|
| **Scenario ID** | S1 |
| **Tester** | BAW, JCE, JPK, WRP |
| **Test scenario** | Verify that a new user can get an account, sees clear errors for wrong input, and can log in. |
| **Preconditions** | - Mealie is running.<br>- An admin account exists.<br>- The admin has made an invite link. |
| **Test steps** | 1. Open the invite link.<br>2. Fill in the account details.<br>3. Confirm and submit.<br>4. Log in with the new account. |
| **Expected result** | The account is created and the user reaches the home page. |
| **Postconditions** | The new account exists as a normal user, not an admin. |
| **Pass criteria** | - Wrong input is refused with a clear message.<br>- A refused sign-up creates no account.<br>- The new account can log in. |
| **Test data** | A new and an already used username; valid and invalid emails; matching and different passwords. |
| **Notes** | The first-time setup wizard runs only once per installation, so repeated tests use an invite link. |

### S1 scenarios

| ID | Name | Test scenario | Level | Test cases | Tester |
|---|---|---|---|---|---|
| [S1-UF1](test-cases-wrp.md#s1-uf1-required-fields) | Required fields | Verify that a required sign-up field is accepted only when it has real text, and that an empty field or one with only spaces is refused with a message. | Unit, frontend | 4 | WRP |
| [S1-UF2](test-cases-jpk.md#s1-uf2-email-format) | Email format | Verify that the sign-up form accepts an email only when it has a complete format (name, @, domain and ending), and shows a message for any other text. | Unit, frontend | 6 | JPK |
| [S1-UB4](test-cases-baw.md#s1-ub4-passwords-match) | Passwords match | Verify that a sign-up is accepted only when the password and its confirmation are exactly the same, including capital letters and spaces. | Unit, backend | 4 | BAW |
| [S1-UF5](test-cases-jce.md#s1-uf5-password-strength) | Password strength | Verify that the password meter gives a stronger label to longer and more varied passwords, and rates short or common ones as weak. | Unit, frontend | 6 | JCE |
| [S1-API3](test-cases-wrp.md#s1-api3-refused-sign-ups) | Refused sign-ups | Verify that the server refuses a sign-up when the username is taken, the passwords differ, or the invite is missing or made up, and that a refused try does not use up a real invite. | Integration, API | 5 | WRP |
| [S1-PLW3](test-cases-jce.md#s1-plw3-sign-up-with-mistakes) | Sign-up with mistakes | Verify that a new user who makes mistakes in the sign-up form sees a clear message for each one, cannot continue until all are fixed, and can then go on. | System, Playwright | 5 | JCE |
| [S1-MAN1](test-cases-baw.md#s1-man1-account-setup) | Account Setup | Verify by hand that a new user can complete the setup wizard and the sign-up form, also when going back, using unusual names or reusing an invite. | System, manual | 6 | BAW |

---

## S2 Create and Import Recipe

| Field | Details |
|---|---|
| **Scenario ID** | S2 |
| **Tester** | BAW, JCE, JPK, WRP |
| **Test scenario** | Verify that a recipe can be created by hand or imported, with the right data. |
| **Preconditions** | - The user is logged in.<br>- AI is off.<br>- Seed data is loaded. |
| **Test steps** | 1. Create a recipe by name.<br>2. Fill in the details and add a photo.<br>3. Save the recipe.<br>4. Import recipes from pasted data, a website link and the bulk importer.<br>5. Open each recipe and check it. |
| **Expected result** | Every recipe is saved with the right name, details and photo. |
| **Postconditions** | The recipes are stored and can be opened again. |
| **Pass criteria** | - The data is the same after a reload.<br>- Recipes with the same name stay separate.<br>- Unsupported photos and invalid links are refused. |
| **Test data** | Recipe "Nasi Goreng"; a recipe as HTML and JSON; a public recipe link; a JPG, a PDF and a renamed text file. |
| **Notes** | Importing from a link needs internet. |

### S2 scenarios

| ID | Name | Test scenario | Level | Test cases | Tester |
|---|---|---|---|---|---|
| [S2-UF2](test-cases-jce.md#s2-uf2-servings-and-yield) | Servings and yield | Verify that the servings and yield fields keep whole numbers, decimals, zero and empty values as entered, and do not accept a negative number. | Unit, frontend | 6 | JCE |
| [S2-UB4](test-cases-baw.md#s2-ub4-ingredient-amount) | Ingredient amount | Verify that an ingredient amount is kept as entered up to 3 decimals, is rounded after that, may be empty, and cannot be negative. | Unit, backend | 7 | BAW |
| [S2-UB7](test-cases-wrp.md#s2-ub7-cleaning-imported-data) | Cleaning imported data | Verify that servings, yield, time and tags from a website end up in the right recipe fields in a readable form, and that missing data does not cause an error. | Unit, backend | 6 | WRP |
| [S2-UF8](test-cases-jpk.md#s2-uf8-website-link) | Website link | Verify that the import page accepts only a full website link that starts with http or https, and shows a message for any other text. | Unit, frontend | 6 | JPK |
| [S2-API4](test-cases-baw.md#s2-api4-photo-upload) | Photo upload | Verify that the server saves a supported photo to a recipe, refuses files that are not photos even when they are renamed, and keeps the earlier photo after a refusal. | Integration, API | 5 | BAW |
| [S2-PLW1](test-cases-wrp.md#s2-plw1-create-a-recipe-by-hand) | Create a recipe by hand | Verify that a user can create a recipe in the browser with all its details and a photo, that nothing is lost after a reload, and that a blank name is not allowed. | System, Playwright | 3 | WRP |
| [S2-PLW3](test-cases-baw.md#s2-plw3-import-from-a-website-link) | Import from a website link | Verify that a user can import a recipe by pasting a website link, and gets a clear message when the page has no recipe or the link is incomplete. | System, Playwright | 3 | BAW |
| [S2-MAN1](test-cases-wrp.md#s2-man1-create-and-import-recipe) | Create and Import Recipe | Verify by hand that recipes from pasted data, different websites and the bulk importer are imported correctly, and that broken data is explained clearly. | System, manual | 5 | WRP |

---

## S3 Edit and Parse Recipe

| Field | Details |
|---|---|
| **Scenario ID** | S3 |
| **Tester** | BAW, JCE, JPK, WRP |
| **Test scenario** | Verify that a saved recipe can be changed safely, and that its ingredient text becomes amount, unit and food. |
| **Preconditions** | - A recipe with plain text ingredients exists.<br>- AI is off.<br>- A second account exists that is not an admin. |
| **Test steps** | 1. Open the recipe and parse its ingredients.<br>2. Review the uncertain ingredients and create missing foods.<br>3. Save the recipe.<br>4. Lock the recipe and try to edit it with the second account.<br>5. Leave a comment. |
| **Expected result** | The ingredients are split correctly, and the recipe is saved. |
| **Postconditions** | The parsed ingredients, the new foods and the comment are stored. |
| **Pass criteria** | - Amount, unit and food are still right after a reload.<br>- A missing food is created once.<br>- A locked recipe cannot be edited by the second account.<br>- Empty comments are refused. |
| **Test data** | "1/2 cup sugar"; "2 eggs"; "1 can (400 g) tomatoes"; a food that does not exist yet. |
| **Notes** | Creating foods needs permission, so the admin account is used for parsing. |

### S3 scenarios

| ID | Name | Test scenario | Level | Test cases | Tester |
|---|---|---|---|---|---|
| [S3-UB1](test-cases-wrp.md#s3-ub1-amounts-and-fractions) | Amounts and fractions | Verify that the Brute Parser reads the amount at the start of an ingredient correctly when it is written as a whole number, a fraction, a mixed number or a number with a comma. | Unit, backend | 6 | WRP |
| [S3-UB2](test-cases-baw.md#s3-ub2-text-in-brackets) | Text in brackets | Verify that the Brute Parser moves text in brackets to the note and still reads the right amount, unit and food, wherever the brackets are. | Unit, backend | 5 | BAW |
| [S3-UF7](test-cases-jce.md#s3-uf7-create-missing-food) | Create missing food | Verify that a user who reviews an ingredient with an unknown food can create that food once or add it as another name, and sees an error when this is not allowed. | Unit, frontend | 5 | JCE |
| [S3-UB10](test-cases-jpk.md#s3-ub10-comments) | Comments | Verify that a comment is accepted only when it has real text, that spaces around it are removed, and that a long comment is kept in full. | Unit, backend | 5 | JPK |
| [S3-API1](test-cases-jpk.md#s3-api1-parse-save-read-back) | Parse, save, read back | Verify that both non-AI parsers split the same ingredients into the right amount, unit and food through the API, and that the result is unchanged after saving it in a recipe. | Integration, API | 4 | JPK |
| [S3-PLW1](test-cases-jce.md#s3-plw1-review-parsed-ingredients) | Review parsed ingredients | Verify that a user can parse a recipe's ingredients in the browser, is asked to review only the uncertain ones, can correct them, and finds the same result after a reload. | System, Playwright | 4 | JCE |
| [S3-MAN1](test-cases-jce.md#s3-man1-edit-and-parse-recipe) | Edit and Parse Recipe | Verify by hand that a recipe stays correct when it is parsed in Indonesian, edited in two tabs, locked, commented on, or changed after its steps are linked. | System, manual | 5 | JCE |

---

## S4 Meal Plan and Shopping List

| Field | Details |
|---|---|
| **Scenario ID** | S4 |
| **Tester** | BAW, JCE, JPK, WRP |
| **Test scenario** | Verify that a user can plan meals for a week and turn them into a shopping list with the right amounts. |
| **Preconditions** | - At least 3 recipes with parsed ingredients exist.<br>- Two shopping lists exist.<br>- AI is off. |
| **Test steps** | 1. Open a recipe and change the serving size.<br>2. Add recipes and a random dish to the meal plan.<br>3. Add the week to a shopping list.<br>4. Tick off items on the list.<br>5. Mark a recipe as made. |
| **Expected result** | The plan shows the right meals, and the list has the right ingredients and amounts. |
| **Postconditions** | The meal plan, the shopping list and the "Last Made" date are stored. |
| **Pass criteria** | - The list has the ingredients of every planned meal.<br>- The same food is on one line with the right total.<br>- Random dishes follow the planner rules. |
| **Test data** | Three recipes, two of them sharing a food; one recipe tagged "soup"; the rule "only soup on Mondays". |
| **Notes** | Expected dates depend on the day of the test. |

### S4 scenarios

| ID | Name | Test scenario | Level | Test cases | Tester |
|---|---|---|---|---|---|
| [S4-UB3](test-cases-wrp.md#s4-ub3-merging-items) | Merging items | Verify that two items with the same food become one line with the right total on the shopping list, and that different foods, ticked items and units that do not fit together stay apart. | Unit, backend | 6 | WRP |
| [S4-UF6](test-cases-baw.md#s4-uf6-planner-rules) | Planner rules | Verify that a planner rule is used only for meals on its own day and meal type, that a rule for any day always counts, and that a whole-week meal ignores rules for one day. | Unit, frontend | 6 | BAW |
| [S4-UB7](test-cases-jce.md#s4-ub7-random-dish) | Random dish | Verify that the random dish is always chosen from the recipes that fit the planner rules, and that the user is told when no recipe fits. | Unit, backend | 5 | JCE |
| [S4-UF12](test-cases-jpk.md#s4-uf12-create-a-list) | Create a list | Verify that a shopping list is created only when it has a name, that spaces around the name are removed, and that a failed try shows an error. | Unit, frontend | 5 | JPK |
| [S4-API2](test-cases-jce.md#s4-api2-random-dish-follows-the-rules) | Random dish follows the rules | Verify that the server adds a random dish that fits the rule for the chosen day, refuses when no recipe fits, and ignores a rule for another day. | Integration, API | 4 | JCE |
| [S4-PLW2](test-cases-jpk.md#s4-plw2-serving-size-to-shopping-list) | Serving size to shopping list | Verify that when a user changes the serving size of a recipe, all ingredient amounts change with it, both on the recipe page and on the shopping list. | System, Playwright | 3 | JPK |
| [S4-MAN1](test-cases-jpk.md#s4-man1-meal-plan-and-shopping-list) | Meal Plan and Shopping List | Verify by hand that a user can plan a week, move meals, change serving sizes and shop from the list, also on a small screen, without the plan and the list disagreeing. | System, manual | 6 | JPK |

---

## S5 AI Features

| Field | Details |
|---|---|
| **Scenario ID** | S5 |
| **Tester** | BAW, JCE, JPK, WRP |
| **Test scenario** | Verify that Mealie reads recipes from text, photos and documents with an AI provider connected. |
| **Preconditions** | - S1 to S4 are done.<br>- An AI provider and its key are available.<br>- Internet is available. |
| **Test steps** | 1. Add the AI provider and test the connection.<br>2. Import a recipe from text, a photo and a document.<br>3. Parse ingredients with the AI Parser.<br>4. Check the results.<br>5. Remove the provider. |
| **Expected result** | Each import creates a recipe with a name, ingredients and steps. |
| **Postconditions** | The imported recipes are stored, and AI is off again. |
| **Pass criteria** | - The connection test succeeds.<br>- Each imported recipe has a name, ingredients and steps.<br>- A failed AI step does not lose a normal import. |
| **Test data** | A recipe as plain text, as a photo and as a PDF; provider details. |
| **Notes** | Above unit level, this scenario is tested manually only, because AI answers change each time and need a real key. Exact words are not compared. Keys are never stored in the repository. |

### S5 scenarios

| ID | Name | Test scenario | Level | Test cases | Tester |
|---|---|---|---|---|---|
| [S5-UB1](test-cases-wrp.md#s5-ub1-provider-fields) | Provider fields | Verify that an AI provider is accepted only when its name, model and key are filled in and its waiting time is not negative. | Unit, backend | 7 | WRP |
| [S5-UB5](test-cases-baw.md#s5-ub5-ai-confidence) | AI confidence | Verify that Mealie gives an AI result full confidence when it matches the original ingredient text, and a lower score when the amount, note or food is wrong or missing. | Unit, backend | 5 | BAW |
| [S5-UB8](test-cases-jpk.md#s5-ub8-very-long-text) | Very long text | Verify that text of up to 100,000 characters is sent to the AI unchanged, that longer text is cut and marked, and that a short text next to a long page is kept in full. | Unit, backend | 4 | JPK |
| [S5-UB9](test-cases-jce.md#s5-ub9-clean-up-of-normal-imports) | Clean-up of normal imports | Verify that the optional AI step after a normal import runs only when AI and its setting are both on, and that the imported recipe is never lost when the AI fails. | Unit, backend | 4 | JCE |
| [S5-MAN1](test-cases-jce.md#s5-man1-ai-features) | AI Features | Verify by hand that a user can connect an AI provider and import complete recipes from text, a photo and a document, and gets a clear message when there is no recipe to read. | System, manual | 6 | JCE |
