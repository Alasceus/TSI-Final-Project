// S2-UF2 Servings and yield (Tester: JCE)
// Types into the servings and yield fields, and checks the value that the recipe keeps.

import { mount } from "@vue/test-utils";
import { expect, test } from "vitest";
import { createVuetify } from "vuetify"; // The library of Mealie's input fields
import * as components from "vuetify/components";
import RecipePageInfoEditor from "~/components/Domain/Recipe/RecipePage/RecipePageParts/RecipePageInfoEditor.vue"; // Mealie's form

// Opens the form with a recipe for 1 serving. The time fields are replaced by an empty fake.
function openForm() {
  const recipe = { name: "Roti", recipeServings: 1, recipeYieldQuantity: 0, recipeYield: "" };
  return mount(RecipePageInfoEditor, {
    props: { modelValue: recipe as never },
    global: { plugins: [createVuetify({ components })], stubs: { RecipeTimeInput: true } },
  });
}

type Form = ReturnType<typeof openForm>;

// Enters a value in the field with this label, then leaves the field.
async function enter(form: Form, label: string, value: string) {
  const id = form.findAll("label[for]").find(item => item.text() === label)!.attributes("for");
  const field = form.find(`[id="${id}"]`);
  await field.trigger("focus");
  await field.setValue(value);
  await field.trigger("blur");
}

const recipeOf = (form: Form) => form.props("modelValue");
const errorsOf = (form: Form) => form.findAll(".v-input--error");

test("S2-UF2-TC-1 Whole number", async () => {
  const form = openForm();
  await enter(form, "Servings", "4");
  expect(recipeOf(form).recipeServings).toBe(4);
});

test("S2-UF2-TC-2 Decimal", async () => {
  const form = openForm();
  await enter(form, "Servings", "2.5");
  expect(recipeOf(form).recipeServings).toBe(2.5);
});

test("S2-UF2-TC-3 Zero", async () => {
  const form = openForm();
  await enter(form, "Servings", "0");
  expect(recipeOf(form).recipeServings).toBe(0);
  expect(errorsOf(form)).toHaveLength(0);
});

test("S2-UF2-TC-4 Empty", async () => {
  const form = openForm();
  await enter(form, "Servings", "");
  expect(recipeOf(form).recipeServings).toBeNull();
  expect(errorsOf(form)).toHaveLength(0);
});

test("S2-UF2-TC-5 Negative number", async () => {
  const form = openForm();
  await enter(form, "Servings", "-1");
  expect(recipeOf(form).recipeServings).toBeGreaterThanOrEqual(0);
});

test("S2-UF2-TC-6 Yield with text", async () => {
  const form = openForm();
  await enter(form, "Yield", "2");
  await enter(form, "Yield Text", "loaves");
  expect(recipeOf(form).recipeYieldQuantity).toBe(2);
  expect(recipeOf(form).recipeYield).toBe("loaves");
});
