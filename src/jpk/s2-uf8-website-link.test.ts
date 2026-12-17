import { describe, it, expect, vi } from "vitest";
import { url } from "~/lib/validators/inputs";

vi.mock("~/composables/use-global-i18n", async () => {
  const { i18n } = await import("~/tests/setup");
  return { useGlobalI18n: () => i18n.global };
});

describe("S2-UF8: Website link", () => {
  it("S2-UF8-TC-1: link with https", () => {
    expect(url("https://example.com/nasi-goreng")).toBe(true);
  });

  it("S2-UF8-TC-2: link with http", () => {
    expect(url("http://example.com/nasi-goreng")).toBe(true);
  });

  it("S2-UF8-TC-3: without http or https", () => {
    expect(url("example.com/nasi-goreng")).toBe("Must Be A Valid URL");
  });

  it("S2-UF8-TC-4: another kind of link (ftp)", () => {
    expect(url("ftp://example.com/nasi-goreng")).toBe("Must Be A Valid URL");
  });

  it("S2-UF8-TC-5: no link at all", () => {
    expect(url("nasi goreng")).toBe("Must Be A Valid URL");
  });

  it("S2-UF8-TC-6: spaces before and after the link", () => {
    expect(url(" https://example.com/nasi-goreng ")).toBe(true);
  });
});