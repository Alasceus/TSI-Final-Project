# Test Scripts

One folder per tester, and one script per scenario. The file name starts with the scenario ID, such as
`s1-uf5-password-strength.test.ts`. The test cases are in
[Deliverable 1](../docs/DELIVERABLE/1-test-scenarios/README.md), and the installation is in [`tools/README.md`](../tools/README.md).

| Kind of test | File ending | Run all | File name example |
|---|---|---|---|
| Unit, frontend | `.test.ts` | `npm run test:unit` | `s1-uf5-password-strength.test.ts` |
| Unit, backend | `.py`, with `_` in the name | `npm run test:unit:backend` | `s5_ub9_clean_up_of_normal_imports.py` |
| API | `.postman_collection.json` | Imported and run in Postman | `s4-api2-random-dish.postman_collection.json` |
| Playwright | `.spec.ts` | `npm run test:browser` | `s1-plw3-sign-up-with-mistakes.spec.ts` |

A part of the name runs only those tests: `npm run test:unit -- jce`, `npm run test:unit -- s1-`, or for the backend
`npm run test:unit:backend -- -k s5`. The output is saved in `test-results/`.

**Testers:** [BAW](#baw) | [JCE](#jce) | [JPK](#jpk) | [WRP](#wrp) | [Good to know](#good-to-know)

In the tables, `app` is `sut/mealie/frontend/app`, `mealie` is `sut/mealie/mealie`, and "Fake part" is a replacement for something
the function needs, such as the server.

---

## BAW

| Scenario | Mealie file | Function and input | Result | Fake part |
|---|---|---|---|---|
| S1-UB4 | `mealie/schema/user/registration.py` | `UserRegistrationCreate(group, email, username, full_name, password, password_confirm)` | Refused: `ValidationError` | - |
| S2-UB4 | `mealie/schema/recipe/recipe_ingredient.py` | `RecipeIngredient(quantity=...)` | `.quantity`. Refused: `ValidationError` | - |
| S3-UB2 | `mealie/services/parser_services/brute/process.py` | `parse(text, parser)` | `amount`, `unit`, `food`, `note` | `parser`, with `data_matcher.find_unit_match` that returns `None` |
| S4-UF6 | `app/composables/use-mealplan-rules.ts` | `getApplicableRules(rules, date, entryType, endDate)`. A rule has `day` and `entryType`; `"unset"` is any day | List of rules that apply. `endDate` is only used for a whole week | - |
| S5-UB5 | `mealie/services/parser_services/openai/parser.py` | `OpenAIParser._calculate_confidence(text, ingredient)` | `average`; 1 is full confidence | The parser is made with `OpenAIParser.__new__(OpenAIParser)` |

**S2-API4 Photo upload**

1. `POST /api/recipes` with `{ "name": "TSI ..." }` gives the slug, the last part of the recipe's address.
2. `PUT /api/recipes/{slug}/image` with the form data `image` (the file) and `extension` (`jpg`).
3. `GET /api/recipes/{slug}` gives `image`. It changes with every accepted photo.

**S2-PLW3 Import from a website link**

- Page `/g/home/r/create/url`: field "Recipe URL", checkbox "Parse recipe ingredients after import", button "Create".
- Messages: "Must Be A Valid URL", "Looks Like We Couldn't Find Anything".

---

## JCE

| Scenario | Mealie file | Function and input | Result | Fake part |
|---|---|---|---|---|
| S1-UF5 | `app/composables/use-passwords.ts` | `usePasswordStrength(password, i18n)` | `strength.value` | - |
| S2-UF2 | `app/components/Domain/Recipe/RecipePage/RecipePageParts/RecipePageInfoEditor.vue` | The form, shown with `mount`; fields "Servings" and "Yield" | `recipeServings`, `recipeYieldQuantity`, `recipeYield` | `RecipeTimeInput` |
| S3-UF7 | `app/composables/recipes/use-parse-ingredients-dialog.ts` | `parseIngredients()`, then `createMissingFood()` or `addMissingFoodAsAlias()` | `currentMissingFood`, and the food of the ingredient | `useUserApi`, `useFoodStore`, `useUnitStore`, `useParsingPreferences`, `useIngredientTextParser`, `useGroupSelf`, `uuid4` |
| S4-UB7 | `mealie/routes/households/controller_mealplan.py` | `GroupMealplanController._get_random_recipes_from_mealplan(...)` and `create_random_meal(...)` | List of recipes; code 404 when none fits | `self`, `get_repositories` |
| S5-UB9 | `mealie/services/scraper/recipe_scraper.py` | `RecipeScraper.scrape(url, html=...)` | The recipe, and whether the AI was called | Import, AI and settings |

S2-UF2 also needs Vuetify, which is not part of the normal installation: `npm install --no-save vuetify@4.3.3`. It is repeated
after each `npm install`.

**S4-API2 Random dish follows the rules**

1. `POST /api/organizers/tags` with a name, and `PATCH /api/recipes/{slug}` to give a recipe the tag.
2. `POST /api/households/mealplans/rules` with `day`, `entryType` and `queryFilterString`, such as `tags.id IN ["<tag id>"]`.
3. `POST /api/households/mealplans/random` with `date` and `entryType` gives the dish in `recipe`.

**S1-PLW3 Sign-up with mistakes**

- Page `/register?token=...`: fields "Username", "Full Name", "Email", "Password", "Confirm Password", button "Next".

**S3-PLW1 Review parsed ingredients**

- Recipe page with `?edit=true`: button "Parse".
- The first page of the window is a summary, with the button "Next".
- The review has "Quantity", "Choose Food" and the button "Create missing food: ...". The last page has "Save".

---

## JPK

| Scenario | Mealie file | Function and input | Result | Fake part |
|---|---|---|---|---|
| S1-UF2 | `app/lib/validators/inputs.ts` | `email(text)` | `true` or the message | `useGlobalI18n` |
| S2-UF8 | `app/lib/validators/inputs.ts` | `url(text)` | `true` or the message | `useGlobalI18n` |
| S3-UB10 | `mealie/schema/recipe/recipe_comments.py` | `RecipeCommentCreate(recipe_id, text)` | `.text`. Refused: `ValidationError` | - |
| S4-UF12 | `app/composables/shopping-list-page/use-add-to-shopping-list-dialog.ts` | `useNewShoppingListForm()`: set `form.name`, then `create()` | The list or `null`; the error is in `toastAlert` | `useUserApi().shopping.lists.createOne` |
| S5-UB8 | `mealie/services/openai/content.py` | `truncate_source_content(text)`, `truncate_source_parts([page, text])` | The text. A cut text ends with `TRUNCATION_NOTICE` | - |

**S3-API1 Parse, save, read back**

1. `POST /api/parser/ingredients` with `{ "parser": "nlp", "ingredients": ["..."] }`. The other parser is `"brute"`.
2. `PATCH /api/recipes/{slug}` with `{ "recipeIngredient": [...] }`, using the `ingredient` parts of the answer.
3. `GET /api/recipes/{slug}` gives `recipeIngredient` again.

**S4-PLW2 Serving size to shopping list**

- Recipe page: "Serves 2" opens the box for the servings. The text is on the page four times, and one is visible.
- Menu of the recipe: "Add to List", then "New List", "List Name" and "Create".

---

## WRP

| Scenario | Mealie file | Function and input | Result | Fake part |
|---|---|---|---|---|
| S1-UF1 | `app/lib/validators/inputs.ts` | `required(text)` | `true` or the message | `useGlobalI18n` |
| S2-UB7 | `mealie/services/scraper/cleaner.py` | `clean_yield(text)`, `clean_time(text, translator)`, `clean_tags(text)` | Servings, yield and yield text; the time as text; a list of tags | - |
| S3-UB1 | `mealie/services/parser_services/brute/process.py` | `parse(text, parser)` | `amount`; 0 is no amount | `parser`, with `data_matcher.find_unit_match` that returns `None` |
| S4-UB3 | `mealie/services/household_services/shopping_lists.py` | `ShoppingListService(repos).can_merge(a, b)` and `merge_items(a, b)`, with two `ShoppingListItemCreate` | `True` or `False`; the merged item | `repos` |
| S5-UB1 | `mealie/schema/group/ai_providers.py` | `AIProviderCreate(name, model, api_key, timeout)` | Refused: `ValidationError` | - |

**S1-API3 Refused sign-ups**

1. `POST /api/households/invitations` with `{ "uses": 1 }` gives the `token` of the invite.
2. `POST /api/users/register` with `groupToken`, `email`, `username`, `fullName`, `password`, `passwordConfirm`. Without an
   invite, `group` is sent instead of `groupToken`.

**S2-PLW1 Create a recipe by hand**

- Page `/g/home/r/create/new`: field "Recipe Name", button "Create".
- Edit page: "Servings", "Yield", "Prep Time" (boxes for hours and minutes), "Image", "Add", "Save".

---

## Good to know

| Topic | Note |
|---|---|
| Test data | Everyone keeps their own data in Mealie. Test items have names that start with `TSI`, and are deleted after the test |
| Units | Mealie shows `100 grams sugar` for `100 g sugar` |
| Group name | `home` in the addresses is the name of the group. It differs when the group was renamed |
| API login | `POST /api/auth/token` with the form data `username` and `password` gives the `access_token` |
| Tests without login | Mealie also accepts the login cookie, so it is switched off in Postman ("Disable cookie jar") |
| Messages in unit tests | `useGlobalI18n` is replaced by `i18n.global` from `~/tests/setup` |
| S4-UF12 and S3-UF7 | The functions work only inside a component, so the test shows an empty one with `mount` |
| S4-UB3 | `import mealie.routes` comes first. Otherwise the import stops with an error |
| S2-UB7 | The translator comes from `get_locale_provider()` in `mealie/lang/providers.py` |
