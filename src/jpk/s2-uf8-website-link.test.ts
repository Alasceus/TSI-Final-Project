import { describe, it, expect, vi } from "vitest";
import { url } from "~/lib/validators/inputs";

vi.mock("~/composables/use-global-i18n", async () => {
  const { i18n } = await import("~/tests/setup");
  return { useGlobalI18n: () => i18n.global };
});

describe("S2-UF8: Website link", () => {
  it("S2-UF8-TC-1: menerima link dengan https", () => {
    expect(url("https://example.com/nasi-goreng")).toBe(true);
  });

  it("S2-UF8-TC-2: menerima link dengan http", () => {
    expect(url("http://example.com/nasi-goreng")).toBe(true);
  });

  it("S2-UF8-TC-3: menolak link tanpa http atau https", () => {
    expect(url("example.com/nasi-goreng")).toBe("Must Be A Valid URL");
  });

  it("S2-UF8-TC-4: menolak jenis link lain (ftp)", () => {
    expect(url("ftp://example.com/nasi-goreng")).toBe("Must Be A Valid URL");
  });

  it("S2-UF8-TC-5: menolak teks biasa yang bukan link", () => {
    expect(url("nasi goreng")).toBe("Must Be A Valid URL");
  });

  it("S2-UF8-TC-6: menerima link valid dengan spasi di awal dan akhir", () => {
    expect(url(" https://example.com/nasi-goreng ")).toBe(true);
  });
});