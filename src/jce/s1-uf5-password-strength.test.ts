// S1-UF5 Password strength (Tester: JCE)
// Checks the label that the password meter gives to a password.

import { expect, test } from "vitest";
import { ref } from "vue";
import { usePasswordStrength } from "~/composables/use-passwords"; // Mealie's meter
import { i18n } from "~/tests/setup"; // Mealie's English texts

// Gives a password to the meter and returns the label.
function labelOf(password: string) {
  return usePasswordStrength(ref(password), i18n.global as never).strength.value;
}

test("S1-UF5-TC-1 Too short", () => {
  expect(labelOf("Ab1!x")).toBe("Weak");
});

test("S1-UF5-TC-2 Contains a common word", () => {
  expect(labelOf("MyPassword123!")).toBe("Weak");
});

test("S1-UF5-TC-3 Only lowercase letters", () => {
  expect(labelOf("abcdefgh")).toBe("Weak");
});

test("S1-UF5-TC-4 Letters and digits", () => {
  expect(labelOf("Nasi1234")).toBe("Good");
});

test("S1-UF5-TC-5 Longer, with a symbol", () => {
  expect(labelOf("NasiGoreng88!")).toBe("Strong");
});

test("S1-UF5-TC-6 Long, with every kind of character", () => {
  expect(labelOf("Kopi-Susu_2026-Enak!")).toBe("Very Strong");
});
