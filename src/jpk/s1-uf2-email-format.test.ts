import { describe, it, expect, vi } from "vitest";
import { email } from "~/lib/validators/inputs";

vi.mock("~/composables/use-global-i18n", async () => {
  const { i18n } = await import("~/tests/setup");
  return { useGlobalI18n: () => i18n.global };
});

describe("S1-UF2: Email format", () => {
  it("S1-UF2-TC-1: menerima email normal", () => {
    expect(email("new.user@example.com")).toBe(true);
  });

  it("S1-UF2-TC-2: menerima email dengan tanda plus dan akhiran negara", () => {
    expect(email("new.user+test@example.co.id")).toBe(true);
  });

  it("S1-UF2-TC-3: menolak email tanpa @", () => {
    expect(email("new.user.example.com")).toBe("Email Must Be Valid");
  });

  it("S1-UF2-TC-4: menolak email tanpa akhiran domain", () => {
    expect(email("new.user@example")).toBe("Email Must Be Valid");
  });

  it("S1-UF2-TC-5: menolak email yang mengandung spasi", () => {
    expect(email("new user@example.com")).toBe("Email Must Be Valid");
  });

  it("S1-UF2-TC-6: menolak email dengan dua tanda @", () => {
    expect(email("new@user@example.com")).toBe("Email Must Be Valid");
  });
});