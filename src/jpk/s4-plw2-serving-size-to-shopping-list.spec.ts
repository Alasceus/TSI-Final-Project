import { test, expect, Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Muat tools/.env menggunakan modul fs bawaan Node.js
const envPath = path.resolve(__dirname, '../../tools/.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  for (const line of envContent.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx > 0) {
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

const BASE_URL = process.env.MEALIE_URL || 'http://localhost:9925';
const USER = process.env.MEALIE_USER || 'changeme@example.com';
const PASSWORD = process.env.MEALIE_PASSWORD || 'MyPassword';

const RECIPE_NAME = 'S4-PLW2 Serving Size Test Recipe';
const SHOPPING_LIST_NAME = `Test list ${Date.now()}`;

test.describe.serial('S4-PLW2 Serving size to shopping list', () => {
  let page: Page;
  let recipeUrl: string;

  test.beforeAll(async ({ browser }, testInfo) => {
    testInfo.setTimeout(60_000);
    page = await browser.newPage();

    // 1. Login lewat UI memakai MEALIE_USER dan MEALIE_PASSWORD dari tools/.env
    await page.goto(`${BASE_URL}/login`);
    await page.locator('#username').fill(USER);
    await page.locator('#password').fill(PASSWORD);
    await page.getByRole('button', { name: /login/i }).click();
    await page.waitForURL((url) => !url.pathname.includes('/login'), { timeout: 15_000 });

    // 2. Siapkan resep prasyarat 2 porsi (200 g rice & 2 eggs ter-parse) via API
    const tokenRes = await page.request.post(`${BASE_URL}/api/auth/token`, {
      form: {
        username: USER,
        password: PASSWORD,
      },
    });
    expect(tokenRes.ok()).toBeTruthy();
    const { access_token } = await tokenRes.json();

    const authHeaders = {
      Authorization: `Bearer ${access_token}`,
      'Content-Type': 'application/json',
    };

    const parseRes = await page.request.post(`${BASE_URL}/api/parser/ingredients`, {
      headers: authHeaders,
      data: {
        parser: 'nlp',
        ingredients: ['200 g rice', '2 eggs'],
      },
    });
    expect(parseRes.ok()).toBeTruthy();
    const parsedItems = await parseRes.json();

    const createRes = await page.request.post(`${BASE_URL}/api/recipes`, {
      headers: authHeaders,
      data: { name: `${RECIPE_NAME} ${Date.now()}` },
    });
    expect(createRes.ok()).toBeTruthy();
    const slug = await createRes.json();

    const ingredientsPayload = parsedItems.map((item: any) => ({
      quantity: item.ingredient.quantity,
      unit: item.ingredient.unit ? { id: item.ingredient.unit.id, name: item.ingredient.unit.name } : null,
      food: item.ingredient.food ? { id: item.ingredient.food.id, name: item.ingredient.food.name } : null,
      note: item.ingredient.note || '',
      display: item.ingredient.display || item.input,
    }));

    const patchRes = await page.request.patch(`${BASE_URL}/api/recipes/${slug}`, {
      headers: authHeaders,
      data: {
        recipeServings: 2,
        recipeYieldQuantity: 2,
        recipeIngredient: ingredientsPayload,
      },
    });
    expect(patchRes.ok()).toBeTruthy();

    recipeUrl = `${BASE_URL}/g/home/r/${slug}`;
  });

  test.afterAll(async () => {
    if (page) {
      await page.close();
    }
  });

  test('S4-PLW2-TC-1 (dua kali porsi)', async () => {
    await page.goto(recipeUrl);

    // Pilih elemen "Serves 2" yang terlihat
    const servesTrigger = page.getByText(/Serves\s*2/i).filter({ visible: true }).first();
    await expect(servesTrigger).toBeVisible({ timeout: 10_000 });
    await servesTrigger.click();

    // Isi kotak input porsi menjadi 4, lalu trigger change/blur (bukan Escape agar tidak batal)
    const servingsInput = page
      .locator('.v-overlay--active input, [role="menu"] input')
      .filter({ visible: true })
      .first();
    await expect(servingsInput).toBeVisible({ timeout: 5_000 });
    await servingsInput.fill('4');
    await servingsInput.dispatchEvent('change');
    await servingsInput.press('Enter');
    await page.locator('body').click({ position: { x: 10, y: 10 } });

    // Verifikasi halaman menampilkan 400 g rice (atau 400g rice) dan 4 eggs
    await expect(page.getByText(/400\s*g?\s*rice/i).filter({ visible: true }).first()).toBeVisible({ timeout: 10_000 });
    await expect(page.getByText(/4\s*eggs/i).filter({ visible: true }).first()).toBeVisible();
  });

  test('S4-PLW2-TC-2 (tambah ke list baru)', async () => {
    // Dengan posisi 4 porsi dari TC-1, klik "Add to List"
    const addToListBtn = page.getByRole('button', { name: /Add to List/i }).filter({ visible: true }).first();
    await expect(addToListBtn).toBeVisible();
    await addToListBtn.click();

    // Buat list baru lewat "New List" -> isi nama list -> klik "Create"
    const newListBtn = page.getByRole('button', { name: /New List/i }).filter({ visible: true }).first();
    await expect(newListBtn).toBeVisible();
    await newListBtn.click();

    const listNameInput = page
      .locator('.v-overlay--active')
      .getByLabel(/List Name|Name/i)
      .filter({ visible: true })
      .first();
    await expect(listNameInput).toBeVisible();
    await listNameInput.fill(SHOPPING_LIST_NAME);

    const createBtn = page
      .locator('.v-overlay--active')
      .getByRole('button', { name: /^Create$/i })
      .filter({ visible: true })
      .first();
    await createBtn.click();

    // Tunggu list baru muncul dan klik/pilih jika masih di dalam dialog
    const listOption = page
      .locator('.v-overlay--active')
      .getByText(SHOPPING_LIST_NAME)
      .filter({ visible: true })
      .first();
    await expect(listOption).toBeVisible({ timeout: 10_000 });
    await listOption.click();

    // Jika dialog belum otomatis tertutup setelah diklik, tekan tombol Add/Confirm
    const confirmAddBtn = page
      .locator('.v-overlay--active')
      .getByRole('button', { name: /^Add$/i })
      .filter({ visible: true })
      .first();
    if (await confirmAddBtn.isVisible({ timeout: 2_000 }).catch(() => false)) {
      await confirmAddBtn.click();
    }

    // Buka halaman shopping list dan masuk ke list yang baru