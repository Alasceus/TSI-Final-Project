import { mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent } from "vue";

// 1. Siapkan fungsi tiruan (mock) yang di-hoist agar aman dipakai di vi.mock
const { mockCreateOne, mockAlertError } = vi.hoisted(() => ({
  mockCreateOne: vi.fn(),
  mockAlertError: vi.fn(),
}));

// 2. Mock useUserApi (diimpor sebagai "../api" oleh use-add-to-shopping-list-dialog.ts)
vi.mock("~/composables/api", () => ({
  useUserApi: () => ({
    shopping: {
      lists: {
        createOne: mockCreateOne,
      },
    },
  }),
}));

// 3. Mock alert dari ~/composables/use-toast
vi.mock("~/composables/use-toast", () => ({
  alert: {
    error: mockAlertError,
  },
}));

// 4. Impor composable yang akan diuji
import { useNewShoppingListForm } from "~/composables/shopping-list-page/use-add-to-shopping-list-dialog";

function mountShoppingListForm() {
  let composableResult!: ReturnType<typeof useNewShoppingListForm>;

  const DummyComponent = defineComponent({
    setup() {
      composableResult = useNewShoppingListForm();
      return {};
    },
    template: "<div />",
  });

  mount(DummyComponent);
  return composableResult;
}

describe("S4-UF12 Create a list - useNewShoppingListForm()", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("S4-UF12-TC-1: membuat shopping list dengan nama normal", async () => {
    const { form, create } = mountShoppingListForm();
    const expectedList = { id: "list-123", name: "Weekly groceries" };
    mockCreateOne.mockResolvedValue({ data: expectedList });

    form.name = "Weekly groceries";
    const result = await create();

    expect(mockCreateOne).toHaveBeenCalledWith({ name: "Weekly groceries" });
    expect(result).not.toBeNull();
    expect(result?.name).toBe("Weekly groceries");
  });

  it("S4-UF12-TC-2: menolak nama kosong dan tidak memanggil API", async () => {
    const { form, create } = mountShoppingListForm();

    form.name = "";
    const result = await create();

    expect(result).toBeNull();
    expect(mockCreateOne).not.toHaveBeenCalled();
  });

  it("S4-UF12-TC-3: menolak nama yang hanya berisi spasi dan tidak memanggil API", async () => {
    const { form, create } = mountShoppingListForm();

    form.name = "   ";
    const result = await create();

    expect(result).toBeNull();
    expect(mockCreateOne).not.toHaveBeenCalled();
  });

  it("S4-UF12-TC-4: memangkas spasi di awal dan akhir nama sebelum memanggil API", async () => {
    const { form, create } = mountShoppingListForm();
    const expectedList = { id: "list-124", name: "Weekly groceries" };
    mockCreateOne.mockResolvedValue({ data: expectedList });

    form.name = " Weekly groceries ";
    const result = await create();

    expect(mockCreateOne).toHaveBeenCalledWith({ name: "Weekly groceries" });
    expect(result).not.toBeNull();
    expect(result?.name).toBe("Weekly groceries");
  });

  it("S4-UF12-TC-5: menangani server error dengan menampilkan toast dan mempertahankan form.name", async () => {
    const { form, create } = mountShoppingListForm();
    mockCreateOne.mockResolvedValue({ data: null });

    form.name = "Weekly groceries";
    const result = await create();

    expect(result).toBeNull();
    expect(mockAlertError).toHaveBeenCalled();
    expect(form.name).toBe("Weekly groceries");
  });
});