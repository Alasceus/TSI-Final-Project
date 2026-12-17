import { test, expect, type Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load tools/.env (if it exists), the same as tools/playwright.config.ts
const envPath = path.resolve(__dirname, '../../tools/.env');
if (fs.existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

const BASE_URL = process.env.MEALIE_URL || 'http://localhost:9925';
const USER = process.env.MEALIE_USER || 'changeme@example.com';
const PASSWORD = process.env.MEALIE_PASSWORD || 'MyPassword';

const RECIPE_NAME = `TSI S4-PLW2 Serving Size Recipe ${Date.now()}`;
const SHOPPING_LIST_NAME = `TSI Test list ${Date.now()}`;

// Mealie shows "200 g rice" as "200 grams rice"
const RICE_AT = (qty: number) => new RegExp(`\\b${qty}\\s*grams?\\s*rice\\b`, 'i');
const EGGS_AT = (qty: number) => new RegExp(`\\b${qty}\\s*eggs\\b`, 'i');

test.describe.serial('S4-PLW2 Serving size to shopping list', () => {
  let recipeSlug: string;
  let recipeUrl: string;
  let token: string;
  let authHeaders: Record<string, string>;
  let shoppingListId: string | undefined;
  let tempListId: string | undefined;

  test.beforeAll(async ({ request }, testInfo) => {
    testInfo.setTimeout(60_000);

    // 1. Get the API token
    const tokenRes = await request.post(`${BASE_URL}/api/auth/token`, {
      form: { username: USER, password: PASSWORD },
    });
    expect(tokenRes.ok()).toBeTruthy();
    token = (await tokenRes.json()).access_token;
    authHeaders = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };

    // 2. Prepare the recipe for 2 servings: 200 g rice and 2 eggs, already parsed
    const parseRes = await request.post(`${BASE_URL}/api/parser/ingredients`, {
      headers: authHeaders,
      data: { parser: 'nlp', ingredients: ['200 g rice', '2 eggs'] },
    });
    expect(parseRes.ok()).toBeTruthy();
    const parsedItems = await parseRes.json();

    const createRes = await request.post(`${BASE_URL}/api/recipes`, {
      headers: authHeaders,
      data: { name: RECIPE_NAME },
    });
    expect(createRes.ok()).toBeTruthy();
    recipeSlug = await createRes.json(); // Mealie answers with the slug as a JSON string

    const patchRes = await request.patch(`${BASE_URL}/api/recipes/${recipeSlug}`, {
      headers: authHeaders,
      data: {
        recipeServings: 2,
        recipeYieldQuantity: 2,
        recipeIngredient: parsedItems.map((item: any) => item.ingredient),
      },
    });
    expect(patchRes.ok()).toBeTruthy();

    recipeUrl = `${BASE_URL}/g/home/r/${recipeSlug}`;

    // 3. With exactly 1 shopping list, the "Add to List" dialog goes straight
    //    to choosing ingredients, so the "New List" button does not appear.
    //    A temporary list makes sure that the "New List" button is always there.
    const listsRes = await request.get(`${BASE_URL}/api/households/shopping/lists?perPage=100`, {
      headers: authHeaders,
    });
    const existingLists = (await listsRes.json()).items as any[];
    if (existingLists.length === 1) {
      const tempRes = await request.post(`${BASE_URL}/api/households/shopping/lists`, {
        headers: authHeaders,
        data: { name: `TSI Temp list ${Date.now()}` },
      });
      tempListId = (await tempRes.json()).id;
    }
  });

  // Every test uses its own `page` (a new context), so that the video,
  // screenshot and trace are recorded. That is why the login is done here.
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.locator('#username').fill(USER);
    await page.locator('#password').fill(PASSWORD);
    await page.getByRole('button', { name: /login/i }).click();
    await page.waitForURL((url) => !url.pathname.includes('/login'), { timeout: 15_000 });
  });

  test.afterAll(async ({ request }) => {
    if (!token) return;
    if (shoppingListId) {
      await request.delete(`${BASE_URL}/api/households/shopping/lists/${shoppingListId}`, {
        headers: authHeaders,
      });
    }
    if (tempListId) {
      await request.delete(`${BASE_URL}/api/households/shopping/lists/${tempListId}`, {
        headers: authHeaders,
      });
    }
    if (recipeSlug) {
      await request.delete(`${BASE_URL}/api/recipes/${recipeSlug}`, {
        headers: authHeaders,
      });
    }
  });

  // Open the recipe and change the servings in the "Serves N" menu
  async function setServings(page: Page, from: number, to: number) {
    await page.goto(recipeUrl);

    const servesTrigger = page
      .getByText(new RegExp(`Serves\\s*${from}\\b`, 'i'))
      .filter({ visible: true })
      .first();
    await expect(servesTrigger).toBeVisible({ timeout: 10_000 });
    await servesTrigger.click();

    const servingsInput = page
      .locator('.v-overlay--active input')
      .filter({ visible: true })
      .first();
    await expect(servingsInput).toBeVisible({ timeout: 5_000 });
    await servingsInput.fill(String(to));
    await servingsInput.press('Enter');

    // Close the servings menu with Escape (no click on the page itself:
    // the top left corner is the app bar, which can lead to /admin/setup)
    await page.keyboard.press('Escape');
    await expect(page.locator('.v-overlay--active')).toHaveCount(0);
  }

  // The visible ingredient line on the recipe page
  function recipeIngredient(page: Page, text: RegExp) {
    return page
      .locator('.ingredient-item')
      .filter({ visible: true })
      .filter({ hasText: text })
      .first();
  }

  test('S4-PLW2-TC-1 (double the servings)', async ({ page }) => {
    await setServings(page, 2, 4);

    // The recipe must show 400 grams rice and 4 eggs
    await expect(recipeIngredient(page, RICE_AT(400))).toBeVisible({ timeout: 10_000 });
    await expect(recipeIngredient(page, EGGS_AT(4))).toBeVisible();
  });

  test('S4-PLW2-TC-2 (add to a new list)', async ({ page }) => {
    // This test has a new page, so first set the servings to 4, as at the end of TC-1
    await setServings(page, 2, 4);
    await expect(recipeIngredient(page, RICE_AT(400))).toBeVisible({ timeout: 10_000 });
    await expect(recipeIngredient(page, EGGS_AT(4))).toBeVisible();

    // "Add to List" is in the menu of the recipe (three dots in the toolbar)
    const menuBtn = page
      .locator('.fixed-bar button[aria-haspopup="menu"]')
      .filter({ visible: true })
      .first();
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    // The menu loads slowly and slides in. Wait until the item is visible
    // and has stopped moving; otherwise the click can hit the search box
    // in the app bar ("Press '/'") or fail because the item is still moving.
    const addToListItem = page
      .getByText('Add to List', { exact: true })
      .filter({ visible: true })
      .first();
    await expect(addToListItem).toBeVisible({ timeout: 10_000 });
    await page.waitForTimeout(500);
    await addToListItem.click();

    // 1. Dialog with the shopping lists -> click "New List"
    const newListBtn = page
      .getByRole('button', { name: /New List/i })
      .filter({ visible: true })
      .first();
    await expect(newListBtn).toBeVisible({ timeout: 10_000 });
    await newListBtn.click();

    // 2. Fill in "List Name", then click "Create"
    const listNameInput = page
      .locator('.v-overlay--active')
      .getByLabel(/List Name/i)
      .filter({ visible: true })
      .first();
    await expect(listNameInput).toBeVisible();
    await listNameInput.fill(SHOPPING_LIST_NAME);

    const createBtn = page
      .locator('.v-overlay--active')
      .getByRole('button', { name: /^Create$/i })
      .filter({ visible: true })
      .first();
    await expect(createBtn).toBeEnabled();
    await createBtn.click();

    // 3. After the list is created, Mealie opens the dialog for choosing ingredients.
    //    Its submit button says "Add to List".
    const addBtn = page
      .locator('.v-overlay--active')
      .getByRole('button', { name: /^Add to List$/i })
      .filter({ visible: true })
      .first();
    await expect(addBtn).toBeVisible({ timeout: 10_000 });
    await addBtn.click();
    await expect(addBtn).toBeHidden({ timeout: 10_000 });

    // 4. Find the new list through the API, then open its page
    const listsRes = await page.request.get(`${BASE_URL}/api/households/shopping/lists?perPage=100`, {
      headers: authHeaders,
    });
    const lists = (await listsRes.json()).items as any[];
    const createdList = lists.find((list) => list.name === SHOPPING_LIST_NAME);
    expect(createdList).toBeTruthy();
    shoppingListId = createdList.id;

    await page.goto(`${BASE_URL}/shopping-lists/${shoppingListId}`);

    // The shopping list must have 400 grams rice and 4 eggs
    const listItem = (text: RegExp) =>
      page
        .locator('.shopping-list-item__text')
        .filter({ visible: true })
        .filter({ hasText: text })
        .first();

    await expect(listItem(RICE_AT(400))).toBeVisible({ timeout: 10_000 });
    await expect(listItem(EGGS_AT(4))).toBeVisible();
  });

  test('S4-PLW2-TC-3 (one and a half times the recipe)', async ({ page }) => {
    await setServings(page, 2, 3);

    // The recipe must show 300 grams rice and 3 eggs
    await expect(recipeIngredient(page, RICE_AT(300))).toBeVisible({ timeout: 10_000 });
    await expect(recipeIngredient(page, EGGS_AT(3))).toBeVisible();
  });
});