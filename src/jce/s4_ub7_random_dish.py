# S4-UB7 Random dish (Tester: JCE)
# Asks Mealie's meal planner for a random dish, and checks which recipe it returns.

from datetime import date
from types import SimpleNamespace
from uuid import uuid4

import pytest
from fastapi import HTTPException

from mealie.lang.providers import get_locale_provider  # Mealie's English texts
from mealie.routes.households import controller_mealplan
from mealie.routes.households.controller_mealplan import GroupMealplanController  # Mealie's meal planner
from mealie.schema.meal_plan.new_meal import RandomPlanEntryCreate

MONDAY = date(2030, 1, 7)
SUNDAY = date(2030, 1, 13)
ONLY_SOUP = 'tags.name = "soup"'


class FakeRecipes:
    """The fake recipe database. It returns the soups when Mealie asks for soup, and otherwise every recipe."""

    def __init__(self, soups, others):
        self.soups = [SimpleNamespace(id=uuid4(), name=name, slug=name) for name in soups]
        self.others = [SimpleNamespace(id=uuid4(), name=name, slug=name) for name in others]
        self.order = None

    def by_user(self, user_id):
        return self

    def page_all(self, pagination):
        self.order = pagination.order_by
        asks_for_soup = "soup" in (pagination.query_filter or "")
        found = self.soups if asks_for_soup else self.others + self.soups
        return SimpleNamespace(items=found[: pagination.per_page])


class FakeRules:
    """The fake planner rules. Like the real ones, it returns the rules of the day and the rules for every day."""

    def __init__(self, rules):
        self.rules = rules

    def get_rules(self, day, entry_type):
        return [SimpleNamespace(query_filter_string=text) for rule_day, text in self.rules if rule_day in (day, "unset")]


class Planner:
    """Mealie's real functions for the random dish, with the fake database around them."""

    _get_random_recipes_from_mealplan = GroupMealplanController._get_random_recipes_from_mealplan
    create_random_meal = GroupMealplanController.create_random_meal

    def __init__(self, rules):
        self.session = None
        self.group_id = uuid4()
        self.user = SimpleNamespace(id=uuid4())
        self.t = get_locale_provider(None).t
        self.repo = SimpleNamespace(_random_seed=lambda: "seed")
        self.repos = SimpleNamespace(group_meal_plan_rules=FakeRules(rules))
        self.mixins = SimpleNamespace(create_one=self.save)

    def save(self, entry):
        return SimpleNamespace(id=1, recipe_id=entry.recipe_id, group_id=self.group_id, household_id=uuid4())

    def publish_event(self, **event):
        pass

    def _notification_message(self, operation, entry):
        return ""


@pytest.fixture
def random_dish(monkeypatch):
    """Asks for a random dish and returns its name."""

    def ask(rules, recipes, end_date=None):
        monkeypatch.setattr(controller_mealplan, "get_repositories", lambda *_, **__: SimpleNamespace(recipes=recipes))
        meal = Planner(rules).create_random_meal(RandomPlanEntryCreate(date=MONDAY, end_date=end_date))
        return next(recipe.name for recipe in recipes.soups + recipes.others if recipe.id == meal.recipe_id)

    return ask


def test_s4_ub7_tc_1_one_recipe_fits(random_dish):
    recipes = FakeRecipes(soups=["Soto"], others=["Rendang", "Nasi Goreng"])

    assert random_dish([("unset", ONLY_SOUP)], recipes) == "Soto"


def test_s4_ub7_tc_2_several_recipes_fit(random_dish):
    recipes = FakeRecipes(soups=["Soto", "Rawon", "Sop Buntut"], others=["Rendang"])

    assert random_dish([("unset", ONLY_SOUP)], recipes) in ["Soto", "Rawon", "Sop Buntut"]
    assert recipes.order == "random"


def test_s4_ub7_tc_3_no_recipe_fits(random_dish):
    recipes = FakeRecipes(soups=[], others=["Rendang", "Nasi Goreng"])

    with pytest.raises(HTTPException) as refusal:
        random_dish([("unset", ONLY_SOUP)], recipes)

    assert refusal.value.status_code == 404
    assert refusal.value.detail["message"] == "No recipes match your rules"


def test_s4_ub7_tc_4_no_rules(random_dish):
    recipes = FakeRecipes(soups=["Soto"], others=["Rendang", "Nasi Goreng"])

    assert random_dish([], recipes) in ["Soto", "Rendang", "Nasi Goreng"]
    assert recipes.order == "random"


def test_s4_ub7_tc_5_meal_for_the_whole_week(random_dish):
    recipes = FakeRecipes(soups=[], others=["Rendang"])

    # There is no soup, so Mealie can only return a dish when it does not use the Monday rule.
    assert random_dish([("monday", ONLY_SOUP)], recipes, end_date=SUNDAY) == "Rendang"
