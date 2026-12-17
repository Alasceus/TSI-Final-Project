// S3-UF7 Create missing food (Tester: JCE)
// Reviews ingredients with an unknown food, and checks what is created, linked and shown.

import { mount } from "@vue/test-utils";
import { expect, test, vi } from "vitest";
import { useParseIngredientsDialog } from "~/composables/recipes/use-parse-ingredients-dialog"; // Mealie's review
import { toastAlert } from "~/composables/use-toast"; // Mealie's message on the screen

// The fake server: it parses, creates and updates, and remembers how often it was asked.
const parse = vi.fn();
const createFood = vi.fn(async (food: object) => ({ ...food, id: "new-food" }) as object | null);
const updateFood = vi.fn(async (food: object) => ({ ...food }));

vi.mock("~/composables/api", () => ({ useUserApi: () => ({ recipes: { parseIngredients: () => parse() } }) }));
vi.mock("~/composables/store", () => {
  const emptyForm = () => ({ data: { name: "" }, reset() { this.data = { name: "" }; } });
  return {
    useFoodStore: () => ({ actions: { createOne: createFood, updateOne: updateFood } }),
    useUnitStore: () => ({ actions: {} }),
    useFoodData: emptyForm,
    useUnitData: emptyForm,
  };
});

// Other parts that the review needs, but that are not tested here.
vi.mock("~/composables/recipes/use-recipe-ingredients", () => ({
  useIngredientTextParser: () => ({ ingredientToParserString: () => "" }),
}));
vi.stubGlobal("useGroupSelf", () => ({ group: { value: null } }));
vi.spyOn(console, "debug").mockImplementation(() => {});
vi.spyOn(console, "log").mockImplementation(() => {});

// Opens the review for ingredients with these unknown foods. It starts at the first one.
async function openReview(...foods: string[]) {
  createFood.mockClear();
  toastAlert.open = false;
  parse.mockResolvedValue({
    data: foods.map(name => ({ input: name, confidence: { average: 1 }, ingredient: { quantity: 1, food: { name } } })),
  });

  let review!: ReturnType<typeof useParseIngredientsDialog>;
  mount({
    setup() {
      review = useParseIngredientsDialog(foods.map(note => ({ note })), () => {});
      return () => null;
    },
  });
  await review.parseIngredients();
  expect(review.currentMissingFood.value).toBe(foods[0]);
  return review;
}

type Review = Awaited<ReturnType<typeof openReview>>;
const foodOf = (review: Review, index: number) => review.parsedIngs.value[index]!.ingredient.food;

test("S3-UF7-TC-1 New food", async () => {
  const review = await openReview("daun pandan");
  await review.createMissingFood();

  expect(createFood).toHaveBeenCalledTimes(1);
  expect(foodOf(review, 0)).toMatchObject({ id: "new-food", name: "daun pandan" });
  expect(review.currentMissingFood.value).toBe("");
});

test("S3-UF7-TC-2 Same missing food twice", async () => {
  const review = await openReview("daun pandan", "daun pandan");
  await review.createMissingFood();
  review.nextIngredient();

  expect(createFood).toHaveBeenCalledTimes(1);
  expect(foodOf(review, 0)).toMatchObject({ id: "new-food" });
  expect(foodOf(review, 1)).toMatchObject({ id: "new-food" });
});

test("S3-UF7-TC-3 Different capital letters", async () => {
  for (const [first, second] of [["Daun Pandan", "daun pandan"], ["daun pandan", "Daun Pandan"]] as const) {
    const review = await openReview(first, second);
    await review.createMissingFood();
    review.nextIngredient();

    expect(createFood).toHaveBeenCalledTimes(1);
    expect(foodOf(review, 0)).toMatchObject({ id: "new-food" });
    expect(foodOf(review, 1)).toMatchObject({ id: "new-food" });
  }
});

test("S3-UF7-TC-4 Add as another name", async () => {
  const review = await openReview("daun bawang");
  review.currentIng.value!.ingredient.food = { id: "green-onion", name: "green onion", aliases: [] };
  await review.addMissingFoodAsAlias();

  expect(updateFood).toHaveBeenCalledTimes(1);
  expect(foodOf(review, 0)).toMatchObject({ id: "green-onion", aliases: [{ name: "daun bawang" }] });
  expect(createFood).not.toHaveBeenCalled();
});

test("S3-UF7-TC-5 No permission", async () => {
  const review = await openReview("daun pandan");
  createFood.mockResolvedValueOnce(null); // The server refuses
  await review.createMissingFood();

  expect(toastAlert).toMatchObject({ open: true, color: "error" });
  expect(review.currentMissingFood.value).toBe("daun pandan");
  expect(foodOf(review, 0)).toBeUndefined();
});
