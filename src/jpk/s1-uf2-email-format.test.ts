import { describe, it, expect, vi } from "vitest";
import { email } from "~/lib/validators/inputs";

vi.mock("~/composables/use-global-i18n", async () => {
  const { i18n } = await import("~/tests/setup");
  return { useGlobalI18n: () => i18n.global };
});

describe("S1-UF2: Email format", () => {
  it("S1-UF2-TC-1: normal email", () => {
    expect(email("new.user@example.com")).toBe(true);
  });

  it("S1-UF2-TC-2: plus sign and country ending", () => {
    expect(email("new.user+test@example.co.id")).toBe(true);
  });

  it("S1-UF2-TC-3: missing @", () => {
    expect(email("new.user.example.com")).toBe("Email Must Be Valid");
  });

  it("S1-UF2-TC-4: missing ending", () => {
    expect(email("new.user@example")).toBe("Email Must Be Valid");
  });

  it("S1-UF2-TC-5: contains a space", () => {
    expect(email("new user@example.com")).toBe("Email Must Be Valid");
  });

  it("S1-UF2-TC-6: two @ signs", () => {
    expect(email("new@user@example.com")).toBe("Email Must Be Valid");
  });
});