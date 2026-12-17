// S3-PLW1 Review parsed ingredients (Tester: JCE)
// Parses the ingredients of a recipe, corrects them in the review, saves, and checks them again.
// The tests share one page and run in order, because later ones use earlier results.

import { expect, type Locator, type Page, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

let page: Page;
let recipe: string; // The last part of the recipe's address
let foodId: string | undefined; // The food that TC-2 creates

const review = () => page.getByRole("dialog");
const button = (name: string) => page.getByRole("button", { name, exact: true });
const createFood = () => button("Create missing food: daun pandan");

// Checks the three boxes of one ingredient: amount, unit and food. The first ingredient is 0.
async function checkIngredient(place: Locator | Page, index: number, amount: string, unit: string, food: string) {
  const row = place.locator("div:has(> .v-number-input):has(> .v-autocomplete)").nth(index);
  await expect(row.getByPlaceholder("Quantity")).toHaveValue(amount);
  await expect(row.locator("input[role=combobox]").nth(0)).toHaveValue(unit);
  await expect(row.locator("input[role=combobox]").nth(1)).toHaveValue(food);
}

// Logs in, and makes a recipe with three ingredients as plain text. One video shows all tests.
test.beforeAll(async ({ browser }, testInfo) => {
  page = await browser.newPage({ recordVideo: { dir: `${testInfo.project.outputDir}/s3-plw1` } });
  await page.goto("/login");
  await page.getByLabel("Email or Username", { exact: true }).fill(process.env.MEALIE_USER!);
  await page.getByLabel("Password", { exact: true }).fill(process.env.MEALIE_PASSWORD!);
  await button("Login").click();
  await expect(page, "login, see tools/.env").not.toHaveURL(/login/);

  const ingredients = ["2 cups flour", "1/2 cup sugar", "3 tbsp daun pandan"];
  const created = await page.request.post("/api/recipes", { data: { name: "TSI Kue Pandan" } });
  recipe = await created.json();
  await page.request.patch(`/api/recipes/${recipe}`, {
    data: { recipeIngredient: ingredients.map(text => ({ note: text })) },
  });
});

// Deletes the recipe and the food that the test made.
test.afterAll(async () => {
  await page.request.delete(`/api/recipes/${recipe}`);
  if (foodId) await page.request.delete(`/api/foods/${foodId}`);
  await page.close();
});

test("S3-PLW1-TC-1 Only uncertain ingredients need a review", async () => {
  await page.goto(`/g/home/r/${recipe}?edit=true`);
  await button("Parse").click();
  await button("Next").click();

  // The review starts at daun pandan, so flour and sugar were not asked.
  await expect(review().getByText("3 tbsp daun pandan")).toBeVisible();
  await expect(createFood()).toBeVisible();
});

test("S3-PLW1-TC-2 Create the missing food", async () => {
  const answer = page.waitForResponse(response =>
    response.url().endsWith("/api/foods") && response.request().method() === "POST");
  await createFood().click();
  foodId = (await (await answer).json()).id;

  await expect(createFood()).toBeHidden();
  await checkIngredient(review(), 0, "3", "tablespoon", "daun pandan");
});

test("S3-PLW1-TC-3 Correct an amount", async () => {
  await review().getByPlaceholder("Quantity").fill("2");
  await button("Next").click();

  await expect(review().getByText("Review parsed ingredients")).toBeVisible();
  await checkIngredient(review(), 2, "2", "tablespoon", "daun pandan");
});

test("S3-PLW1-TC-4 Save and reload", async () => {
  await review().getByRole("button", { name: "Save", exact: true }).click();
  await expect(review()).toBeHidden();
  await page.goto(`/g/home/r/${recipe}?edit=true`);

  await checkIngredient(page, 0, "2", "cup", "flour");
  await checkIngredient(page, 1, "0.5", "cup", "sugar");
  await checkIngredient(page, 2, "2", "tablespoon", "daun pandan");
});
