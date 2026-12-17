import { test, expect, type Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Muat tools/.env (kalau ada), sama seperti tools/playwright.config.ts
const envPath = path.resolve(__dirname, '../../tools/.env');
if (fs.existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

const BASE_URL = process.env.MEALIE_URL || 'http://localhost:9925';
const USER = process.env.MEALIE_USER || 'changeme@example.com';
const PASSWORD = process.env.MEALIE_PASSWORD || 'MyPassword';

const RECIPE_NAME = `TSI S4-PLW2 Serving Size Recipe ${Date.now()}`;
const SHOPPING_LIST_NAME = `TSI Test list ${Date.now()}`;

// Mealie menampilkan "200 g rice" sebagai "200 grams rice"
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

    // 1. Ambil token API
    const tokenRes = await request.post(`${BASE_URL}/api/auth/token`, {
      form: { username: USER, password: PASSWORD },
    });
    expect(tokenRes.ok()).toBeTruthy();
    token = (await tokenRes.json()).access_token;
    authHeaders = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };

    // 2. Siapkan resep prasyarat 2 porsi: 200 g rice & 2 eggs yang sudah di-parse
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
    recipeSlug = await createRes.json(); // Mealie membalas slug berupa string JSON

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

    // 3. Kalau user punya tepat 1 shopping list, dialog "Add to List" langsung
    //    melompat ke pilih bahan sehingga tombol "New List" tidak muncul.
    //    Tambahkan list sementara supaya tombol "New List" selalu ada.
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

  // Tiap test memakai fixture `page` sendiri (context baru) supaya
  // video, screenshot, dan trace terekam. Jadi login lewat UI di sini.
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

  // Buka resep lalu ubah porsi lewat menu "Serves N"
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

    // Tutup menu porsi dengan Escape (jangan klik koordinat body:
    // pojok kiri atas adalah app bar yang bisa membawa ke /admin/setup)
    await page.keyboard.press('Escape');
    await expect(page.locator('.v-overlay--active')).toHaveCount(0);
  }

  // Baris bahan di halaman resep yang terlihat
  function recipeIngredient(page: Page, text: RegExp) {
    return page
      .locator('.ingredient-item')
      .filter({ visible: true })
      .filter({ hasText: text })
      .first();
  }

  test('S4-PLW2-TC-1 (dua kali porsi)', async ({ page }) => {
    await setServings(page, 2, 4);

    // Resep harus menampilkan 400 grams rice dan 4 eggs
    await expect(recipeIngredient(page, RICE_AT(400))).toBeVisible({ timeout: 10_000 });
    await expect(recipeIngredient(page, EGGS_AT(4))).toBeVisible();
  });

  test('S4-PLW2-TC-2 (tambah ke list baru)', async ({ page }) => {
    // Halaman test ini baru, jadi ubah dulu porsinya menjadi 4 seperti akhir TC-1
    await setServings(page, 2, 4);
    await expect(recipeIngredient(page, RICE_AT(400))).toBeVisible({ timeout: 10_000 });
    await expect(recipeIngredient(page, EGGS_AT(4))).toBeVisible();

    // "Add to List" ada di menu konteks resep (tombol tiga titik di toolbar)
    const menuBtn = page
      .locator('.fixed-bar button[aria-haspopup="menu"]')
      .filter({ visible: true })
      .first();
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    // Menu konteks dimuat async dan beranimasi geser. Tunggu item terlihat
    // dan animasinya selesai; kalau tidak, klik bisa mengenai input search
    // di app bar ("Press '/'") atau gagal karena elemen terus bergerak.
    const addToListItem = page
      .getByText('Add to List', { exact: true })
      .filter({ visible: true })
      .first();
    await expect(addToListItem).toBeVisible({ timeout: 10_000 });
    await page.waitForTimeout(500);
    await addToListItem.click();

    // 1. Dialog daftar shopping list -> klik "New List"
    const newListBtn = page
      .getByRole('button', { name: /New List/i })
      .filter({ visible: true })
      .first();
    await expect(newListBtn).toBeVisible({ timeout: 10_000 });
    await newListBtn.click();

    // 2. Isi "List Name" lalu klik "Create"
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

    // 3. Setelah list dibuat, Mealie langsung membuka dialog pilih bahan.
    //    Tombol submit-nya bertuliskan "Add to List".
    const addBtn = page
      .locator('.v-overlay--active')
      .getByRole('button', { name: /^Add to List$/i })
      .filter({ visible: true })
      .first();
    await expect(addBtn).toBeVisible({ timeout: 10_000 });
    await addBtn.click();
    await expect(addBtn).toBeHidden({ timeout: 10_000 });

    // 4. Cari list baru lewat API, lalu buka halamannya
    const listsRes = await page.request.get(`${BASE_URL}/api/households/shopping/lists?perPage=100`, {
      headers: authHeaders,
    });
    const lists = (await listsRes.json()).items as any[];
    const createdList = lists.find((list) => list.name === SHOPPING_LIST_NAME);
    expect(createdList).toBeTruthy();
    shoppingListId = createdList.id;

    await page.goto(`${BASE_URL}/shopping-lists/${shoppingListId}`);

    // Shopping list harus berisi 400 grams rice dan 4 eggs
    const listItem = (text: RegExp) =>
      page
        .locator('.shopping-list-item__text')
        .filter({ visible: true })
        .filter({ hasText: text })
        .first();

    await expect(listItem(RICE_AT(400))).toBeVisible({ timeout: 10_000 });
    await expect(listItem(EGGS_AT(4))).toBeVisible();
  });

  test('S4-PLW2-TC-3 (satu setengah kali resep)', async ({ page }) => {
    await setServings(page, 2, 3);

    // Resep harus menampilkan 300 grams rice dan 3 eggs
    await expect(recipeIngredient(page, RICE_AT(300))).toBeVisible({ timeout: 10_000 });
    await expect(recipeIngredient(page, EGGS_AT(3))).toBeVisible();
  });
});