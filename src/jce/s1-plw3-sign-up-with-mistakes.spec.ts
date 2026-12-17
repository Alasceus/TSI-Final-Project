// S1-PLW3 Sign-up with mistakes (Tester: JCE)
// Fills in the sign-up form with mistakes, and checks the messages and the "Next" button.
// It stops at the confirmation page, so no account is created.

import { expect, type Page, test } from "@playwright/test";

const correct = {
  "Username": "tsi-new-user",
  "Full Name": "Budi",
  "Email": "new.user@example.com",
  "Password": "Nasi1234",
  "Confirm Password": "Nasi1234",
};

const field = (page: Page, label: string) => page.getByLabel(label, { exact: true });
const nextButton = (page: Page) => page.getByRole("button", { name: "Next", exact: true });

// Fills in every field and leaves it, so that Mealie checks it.
async function fillIn(page: Page, details: typeof correct) {
  for (const [label, value] of Object.entries(details)) {
    await field(page, label).fill(value);
    await field(page, label).blur();
  }
}

let invite: string;

// The admin makes an invite. An unused one is used again, because Mealie cannot delete invites.
test.beforeAll(async ({ request }) => {
  const admin = { username: process.env.MEALIE_USER!, password: process.env.MEALIE_PASSWORD! };
  const login = await request.post("/api/auth/token", { form: admin });
  expect(login.status(), "admin login, see tools/.env").toBe(200);

  const invites = await (await request.get("/api/households/invitations")).json();
  const unused = invites.find((item: { usesLeft: number }) => item.usesLeft > 0);
  const created = unused ?? await (await request.post("/api/households/invitations", { data: { uses: 1 } })).json();
  invite = created.token;
});

test.beforeEach(async ({ page }) => {
  await page.goto(`/register?token=${invite}`);
});

test("S1-PLW3-TC-1 Empty fields", async ({ page }) => {
  for (const label of Object.keys(correct)) {
    await field(page, label).click();
    await field(page, label).blur();
  }

  await expect(page.getByText("This Field is Required")).toHaveCount(5);
  await expect(nextButton(page)).toBeDisabled();
});

test("S1-PLW3-TC-2 Wrong email", async ({ page }) => {
  await fillIn(page, { ...correct, Email: "new.user.example.com" });

  await expect(page.getByText("Email Must Be Valid")).toBeVisible();
  await expect(nextButton(page)).toBeDisabled();
});

test("S1-PLW3-TC-3 Password too short", async ({ page }) => {
  await fillIn(page, { ...correct, "Password": "Nasi123", "Confirm Password": "Nasi123" });

  await expect(page.getByText("Must Be At Least 8 Characters")).toBeVisible();
  await expect(nextButton(page)).toBeDisabled();
});

test("S1-PLW3-TC-4 Different passwords", async ({ page }) => {
  await fillIn(page, { ...correct, "Confirm Password": "Nasi12345" });

  await expect(page.getByText("Password must match")).toBeVisible();
  await expect(nextButton(page)).toBeDisabled();
});

test("S1-PLW3-TC-5 Everything corrected", async ({ page }) => {
  await fillIn(page, { ...correct, "Email": "new.user.example.com", "Confirm Password": "Nasi12345" });
  await expect(nextButton(page)).toBeDisabled();

  await fillIn(page, correct);
  await expect(page.getByText("Email Must Be Valid")).toBeHidden();
  await expect(page.getByText("Password must match")).toBeHidden();
  await nextButton(page).click();

  await expect(page.getByRole("button", { name: "Submit" })).toBeVisible();
  await expect(page.getByText(correct.Username)).toBeVisible();
  await expect(page.getByText(correct["Full Name"])).toBeVisible();
  await expect(page.getByText(correct.Email)).toBeVisible();
});
