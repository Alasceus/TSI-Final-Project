# Test Cases: William Reynold Pramudya

**System under test:** Mealie `v3.32.0`, **Version:** 1.1, **Date:** 2026-12-16

**Status values:** Not run, Passed, Failed, Blocked. The actual result is filled in after the test is run.

| ID | Name | Test scenario | Level | Test cases |
|---|---|---|---|---|
| [S1-UF1](#s1-uf1-required-fields) | Required fields | Verify that a required sign-up field is accepted only when it has real text, and that an empty field or one with only spaces is refused with a message. | Unit, frontend | 4 |
| [S2-UB7](#s2-ub7-cleaning-imported-data) | Cleaning imported data | Verify that servings, yield, time and tags from a website end up in the right recipe fields in a readable form, and that missing data does not cause an error. | Unit, backend | 6 |
| [S3-UB1](#s3-ub1-amounts-and-fractions) | Amounts and fractions | Verify that the Brute Parser reads the amount at the start of an ingredient correctly when it is written as a whole number, a fraction, a mixed number or a number with a comma. | Unit, backend | 6 |
| [S4-UB3](#s4-ub3-merging-items) | Merging items | Verify that two items with the same food become one line with the right total on the shopping list, and that different foods, ticked items and units that do not fit together stay apart. | Unit, backend | 6 |
| [S5-UB1](#s5-ub1-provider-fields) | Provider fields | Verify that an AI provider is accepted only when its name, model and key are filled in and its waiting time is not negative. | Unit, backend | 7 |
| [S1-API3](#s1-api3-refused-sign-ups) | Refused sign-ups | Verify that the server refuses a sign-up when the username is taken, the passwords differ, or the invite is missing or made up, and that a refused try does not use up a real invite. | Integration, API | 5 |
| [S2-PLW1](#s2-plw1-create-a-recipe-by-hand) | Create a recipe by hand | Verify that a user can create a recipe in the browser with all its details and a photo, that nothing is lost after a reload, and that a blank name is not allowed. | System, Playwright | 3 |
| [S2-MAN1](#s2-man1-create-and-import-recipe) | Create and Import Recipe | Verify by hand that recipes from pasted data, different websites and the bulk importer are imported correctly, and that broken data is explained clearly. | System, manual | 5 |
| **Total** | **8 scenarios** | | | **42** |

---

## S1-UF1 Required fields

| Field | Details |
|---|---|
| **Big scenario** | [S1 Account Setup](test-scenarios.md#s1-account-setup) |
| **Level** | Unit, frontend |
| **Test technique** | Equivalence partitioning; boundary value analysis |
| **Feature** | Sign-up form |
| **Test scenario** | Verify that a required sign-up field is accepted only when it has real text, and that an empty field or one with only spaces is refused with a message. |
| **Preconditions** | The field is marked as required. |
| **Test steps** | 1. Give the field a value.<br>2. Check whether it is accepted. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The message "This Field is Required" on the form |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S1-UF1-TC-1 | Normal text | Positive | `Budi` | Accepted, without a message. | Accepted, without a message. | Passed |
| S1-UF1-TC-2 | One letter | Positive | `B` | Accepted, without a message. | Accepted, without a message. | Passed |
| S1-UF1-TC-3 | Empty | Negative | Empty | Refused, with the message "This Field is Required". | Refused, with the message "This Field is Required". | Passed |
| S1-UF1-TC-4 | Only spaces | Negative | Three spaces | Refused, with the message "This Field is Required". | Accepted, without a message. | Failed |

```bash
npm.cmd run test:unit -- s1-uf1
```

---

## S2-UB7 Cleaning imported data

| Field | Details |
|---|---|
| **Big scenario** | [S2 Create and Import Recipe](test-scenarios.md#s2-create-and-import-recipe) |
| **Level** | Unit, backend |
| **Test technique** | Equivalence partitioning |
| **Feature** | Recipe import |
| **Test scenario** | Verify that servings, yield, time and tags from a website end up in the right recipe fields in a readable form, and that missing data does not cause an error. |
| **Preconditions** | None. |
| **Test steps** | 1. Give the cleaner the website data.<br>2. Read the cleaned fields. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The meaning of the website data |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S2-UB7-TC-1 | Servings | Positive | `4 servings` | Servings: 4. | Servings: 4. | Passed |
| S2-UB7-TC-2 | Yield | Positive | `2 loaves` | Yield: 2 loaves; servings stay empty. | Yield: 2 loaves; servings stay empty (0). | Passed |
| S2-UB7-TC-3 | Time code | Positive | `PT1H30M` | 1 hour 30 minutes. | 1 hour 30 minutes. | Passed |
| S2-UB7-TC-4 | Time as text | Positive | `about 30 minutes` | The text is kept. | The text is kept. | Passed |
| S2-UB7-TC-5 | Tags with commas | Positive | `soup, quick, easy` | Three separate tags. | Three separate tags: Soup, Quick, Easy. | Passed |
| S2-UB7-TC-6 | Missing data | Negative | No servings, time or tags | The fields stay empty, without an error. | The fields stay empty, without an error. | Passed |

```bash
npm.cmd run test:unit:backend -- -k s2_ub7
```

---

## S3-UB1 Amounts and fractions

| Field | Details |
|---|---|
| **Big scenario** | [S3 Edit and Parse Recipe](test-scenarios.md#s3-edit-and-parse-recipe) |
| **Level** | Unit, backend |
| **Test technique** | Equivalence partitioning |
| **Feature** | Brute Parser |
| **Test scenario** | Verify that the Brute Parser reads the amount at the start of an ingredient correctly when it is written as a whole number, a fraction, a mixed number or a number with a comma. |
| **Preconditions** | The Brute Parser is used. |
| **Test steps** | 1. Give the parser the ingredient text.<br>2. Read the amount. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The meaning of the ingredient text |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S3-UB1-TC-1 | Whole number | Positive | `2 cups flour` | Amount 2. | - | Not run |
| S3-UB1-TC-2 | Fraction | Positive | `1/2 cup sugar` | Amount 0.5. | - | Not run |
| S3-UB1-TC-3 | Fraction sign | Positive | `½ cup sugar` | Amount 0.5. | - | Not run |
| S3-UB1-TC-4 | Mixed number | Positive | `1 1/2 cups milk` | Amount 1.5. | - | Not run |
| S3-UB1-TC-5 | Comma in a large number | Positive | `1,500 g flour` | Amount 1500. | - | Not run |
| S3-UB1-TC-6 | No amount | Negative | `salt to taste` | No amount, without an error; the text is kept. | - | Not run |

---

## S4-UB3 Merging items

| Field | Details |
|---|---|
| **Big scenario** | [S4 Meal Plan and Shopping List](test-scenarios.md#s4-meal-plan-and-shopping-list) |
| **Level** | Unit, backend |
| **Test technique** | Decision table testing |
| **Feature** | Shopping list |
| **Test scenario** | Verify that two items with the same food become one line with the right total on the shopping list, and that different foods, ticked items and units that do not fit together stay apart. |
| **Preconditions** | The shopping list data is provided by a stand-in. |
| **Test steps** | 1. Add both items to the list.<br>2. Read the lines on the list. |
| **Postconditions** | The list has the merged or separate lines. No item is lost. |
| **Expectation based on** | What a shopper expects to see on the list |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S4-UB3-TC-1 | Same food and unit | Positive | 200 g rice and 300 g rice | One line: 500 g rice. | - | Not run |
| S4-UB3-TC-2 | Units that can be converted | Positive | 500 ml milk and 1 liter milk | One line, 1.5 liters in total. | - | Not run |
| S4-UB3-TC-3 | Units that cannot be converted | Negative | 2 cloves garlic and 100 g garlic | Two lines, unchanged. | - | Not run |
| S4-UB3-TC-4 | Different foods | Negative | 200 g rice and 200 g sugar | Two lines, unchanged. | - | Not run |
| S4-UB3-TC-5 | One item is ticked | Negative | 200 g rice (ticked) and 300 g rice | Two lines; the ticked one is unchanged. | - | Not run |
| S4-UB3-TC-6 | Different notes | Positive | 200 g rice, note "white"; 100 g rice, note "washed" | One line: 300 g rice, with both notes. | - | Not run |

---

## S5-UB1 Provider fields

| Field | Details |
|---|---|
| **Big scenario** | [S5 AI Features](test-scenarios.md#s5-ai-features) |
| **Level** | Unit, backend |
| **Test technique** | Equivalence partitioning; boundary value analysis |
| **Feature** | AI provider form |
| **Test scenario** | Verify that an AI provider is accepted only when its name, model and key are filled in and its waiting time is not negative. |
| **Preconditions** | All details that are not named in the test data are valid. |
| **Test steps** | 1. Create a provider with the details.<br>2. Check whether it is accepted. |
| **Postconditions** | Nothing is saved in Mealie. |
| **Expectation based on** | The required fields on the provider form |

| Test Case ID | Test case | Type | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S5-UB1-TC-1 | All details filled in | Positive | Name, model, key and a waiting time of 300 seconds | Accepted. | - | Not run |
| S5-UB1-TC-2 | Empty name | Negative | Name: empty | Refused. | - | Not run |
| S5-UB1-TC-3 | Empty model | Negative | Model: empty | Refused. | - | Not run |
| S5-UB1-TC-4 | Empty key | Negative | Key: empty | Refused. | - | Not run |
| S5-UB1-TC-5 | Name with only spaces | Negative | Name: three spaces | Refused. | - | Not run |
| S5-UB1-TC-6 | Negative waiting time | Negative | Waiting time: `-1` | Refused. | - | Not run |
| S5-UB1-TC-7 | Waiting time of zero | Positive | Waiting time: `0` | Accepted. | - | Not run |

---

## S1-API3 Refused sign-ups

| Field | Details |
|---|---|
| **Big scenario** | [S1 Account Setup](test-scenarios.md#s1-account-setup) |
| **Level** | Integration, API |
| **Test technique** | Decision table testing |
| **Feature** | Sign-up |
| **Test scenario** | Verify that the server refuses a sign-up when the username is taken, the passwords differ, or the invite is missing or made up, and that a refused try does not use up a real invite. |
| **Preconditions** | - The admin has made an invite for one person.<br>- Open sign-up is switched off.<br>- The test cases run in order, because later ones use earlier results. |
| **Postconditions** | Only the valid sign-up created an account. The invite is used up. |
| **Expectation based on** | The sign-up rules of Mealie |

| Test Case ID | Test case | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S1-API3-TC-1 | Username already taken | Negative | Sign up with the real invite and valid details, but with the admin's username. | Refused (409); no account is created. | - | Not run |
| S1-API3-TC-2 | Different passwords | Negative | Sign up with the real invite and valid details, but with two different passwords. | Refused (422); no account is created. | - | Not run |
| S1-API3-TC-3 | Made-up invite | Negative | Sign up with valid details, but with the invite `not-a-real-invite`. | Refused (400); no account is created. | - | Not run |
| S1-API3-TC-4 | No invite | Negative | Sign up with valid details and a group name, but without an invite. | Refused (403); no account is created. | - | Not run |
| S1-API3-TC-5 | Invite still works | Positive | After the refused sign-ups, sign up with valid details and the real invite. | Accepted (201); the account is created and is not an admin. | - | Not run |

---

## S2-PLW1 Create a recipe by hand

| Field | Details |
|---|---|
| **Big scenario** | [S2 Create and Import Recipe](test-scenarios.md#s2-create-and-import-recipe) |
| **Level** | System, Playwright |
| **Test technique** | Use case testing |
| **Feature** | Recipe page |
| **Test scenario** | Verify that a user can create a recipe in the browser with all its details and a photo, that nothing is lost after a reload, and that a blank name is not allowed. |
| **Preconditions** | - The user is logged in.<br>- The test cases run in order, because later ones use earlier results. |
| **Postconditions** | Two recipes named "Nasi Goreng" exist, each with its own link. |
| **Expectation based on** | The create page and the recipe page |

| Test Case ID | Test case | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S2-PLW1-TC-1 | Full recipe | Positive | 1. Create the recipe "Nasi Goreng".<br>2. Add 4 servings, a preparation time of 15 minutes, two ingredients, a tag and a photo.<br>3. Save, then reload the page. | Every detail and the photo are still there. | - | Not run |
| S2-PLW1-TC-2 | Name with only spaces | Negative | 1. Open the create page.<br>2. Enter three spaces as the name. | "Create" stays off. | - | Not run |
| S2-PLW1-TC-3 | Same name twice | Positive | 1. Create a second recipe "Nasi Goreng".<br>2. Open both recipes. | Both recipes exist with their own name; the first one is unchanged. | - | Not run |

---

## S2-MAN1 Create and Import Recipe

| Field | Details |
|---|---|
| **Big scenario** | [S2 Create and Import Recipe](test-scenarios.md#s2-create-and-import-recipe) |
| **Level** | System, manual |
| **Test technique** | Experience-based: error guessing (test cases) and exploratory testing (exploring goal) |
| **Feature** | Create and import pages |
| **Test scenario** | Verify by hand that recipes from pasted data, different websites and the bulk importer are imported correctly, and that broken data is explained clearly. |
| **Preconditions** | - The user is logged in, and AI is off.<br>- Internet is available. |
| **Postconditions** | Only complete recipes are saved. The bulk import report is available. |
| **Exploring goal** | Try to import a recipe that ends up with missing or wrong data. Time: 30 minutes, after the test cases. |
| **Expectation based on** | What a user would expect from the page and its messages |

| Test Case ID | Test case | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| S2-MAN1-TC-1 | Pasted recipe data | Positive | Import the same recipe as HTML and as JSON. | Both recipes have the right name, ingredients and steps. | - | Not run |
| S2-MAN1-TC-2 | Broken data | Negative | Delete part of the JSON and import it. | A clear error is shown, and no recipe is created. | - | Not run |
| S2-MAN1-TC-3 | Three websites | Positive | Import one dish from three different websites. | Each recipe matches its website. | - | Not run |
| S2-MAN1-TC-4 | Very large photo | Negative | Upload a photo larger than 20 MB. | The photo is saved, or refused with a clear message. | - | Not run |
| S2-MAN1-TC-5 | Bulk import with a wrong link | Negative | 1. Import two good links and one wrong link together.<br>2. Open the report. | Two recipes are created, and the report names the wrong link. | - | Not run |
