// S1-UF1 Required fields. Unit, frontend: Vitest.
// Mealie file: frontend/app/lib/validators/inputs.ts, function required(text).
// Test cases: docs/DELIVERABLE/1-test-scenarios/test-cases-wrp.md
import { describe, expect, test, vi } from "vitest";
import { required } from "~/lib/validators/inputs";

// required() asks useGlobalI18n(), which needs a Vue component.
// Here it uses Mealie's own test i18n, with the real English texts.
vi.mock("~/composables/use-global-i18n", async () => {
  const { i18n } = await import("~/tests/setup");
  return { useGlobalI18n: () => i18n.global };
});

const REQUIRED_MESSAGE = "This Field is Required";

describe("S1-UF1 Required fields", () => {
  test("S1-UF1-TC-1 normal text", () => {
    expect(required("Budi")).toBe(true);
  });

  test("S1-UF1-TC-2 one letter", () => {
    expect(required("B")).toBe(true);
  });

  test("S1-UF1-TC-3 empty", () => {
    expect(required("")).toBe(REQUIRED_MESSAGE);
  });

  test("S1-UF1-TC-4 only spaces", () => {
    expect(required("   ")).toBe(REQUIRED_MESSAGE);
  });
});
