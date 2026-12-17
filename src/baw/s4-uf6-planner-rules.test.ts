/**
 * S4-UF6 Planner rules: a rule applies only to meals on its own day and meal type, a rule for any
 * day always applies, and a whole-week meal ignores rules for a single day.
 */

import { describe, expect, test } from "vitest";
import { getApplicableRules } from "~/composables/use-mealplan-rules";
import type { PlanEntryType, PlanRulesDay, PlanRulesOut, PlanRulesType } from "~/lib/api/types/meal-plan";

function makeRule(id: string, day: PlanRulesDay, entryType: PlanRulesType): PlanRulesOut {
  return {
    id,
    groupId: "tsi-group",
    householdId: "tsi-household",
    day,
    entryType,
    queryFilterString: "",
    queryFilter: {},
  };
}

// Fixed local dates: 2026-08-17 is a Monday and 2026-08-18 is a Tuesday.
const monday = new Date(2026, 7, 17);
const tuesday = new Date(2026, 7, 18);
const endOfWeek = new Date(2026, 7, 23);

const mondayDinner = makeRule("monday-dinner", "monday", "dinner");
const anyDayDinner = makeRule("any-day-dinner", "unset", "dinner");

interface Case {
  id: string;
  rules: PlanRulesOut[];
  date: Date;
  entryType: PlanEntryType;
  endDate: Date | null;
  expected: string[];
}

const cases: Case[] = [
  {
    id: "S4-UF6-TC-1",
    rules: [mondayDinner],
    date: monday,
    entryType: "dinner",
    endDate: null,
    expected: ["monday-dinner"],
  },
  {
    id: "S4-UF6-TC-2",
    rules: [mondayDinner],
    date: tuesday,
    entryType: "dinner",
    endDate: null,
    expected: [],
  },
  {
    id: "S4-UF6-TC-3",
    rules: [mondayDinner],
    date: monday,
    entryType: "lunch",
    endDate: null,
    expected: [],
  },
  {
    id: "S4-UF6-TC-4",
    rules: [anyDayDinner],
    date: tuesday,
    entryType: "dinner",
    endDate: null,
    expected: ["any-day-dinner"],
  },
  {
    id: "S4-UF6-TC-5",
    rules: [mondayDinner, anyDayDinner],
    date: monday,
    entryType: "dinner",
    endDate: null,
    expected: ["monday-dinner", "any-day-dinner"],
  },
  {
    id: "S4-UF6-TC-6",
    rules: [mondayDinner, anyDayDinner],
    date: monday,
    entryType: "dinner",
    endDate: endOfWeek,
    expected: ["any-day-dinner"],
  },
];

describe("S4-UF6 planner rules", () => {
  test.each(cases)("$id", ({ rules, date, entryType, endDate, expected }) => {
    const applied = getApplicableRules(rules, date, entryType, endDate).map(rule => rule.id);
    expect(applied).toEqual(expected);
  });
});
