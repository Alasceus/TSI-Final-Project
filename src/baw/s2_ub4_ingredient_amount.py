"""S2-UB4 Ingredient amount: an amount is kept up to 3 decimals, rounded after that, may be empty, and cannot be negative."""

import pytest
from pydantic import ValidationError

from mealie.schema.recipe.recipe_ingredient import RecipeIngredient

# The test cases of S2-UB4: (test case ID, quantity, accepted, expected quantity when accepted)
CASES = [
    ("S2-UB4-TC-1", 2, True, 2),
    ("S2-UB4-TC-2", 1.5, True, 1.5),
    ("S2-UB4-TC-3", 1.2346, True, 1.235),
    ("S2-UB4-TC-4", "", True, None),
    ("S2-UB4-TC-5", -1, False, None),
    ("S2-UB4-TC-6", 0, True, 0),
    ("S2-UB4-TC-7", 1.234, True, 1.234),
]


@pytest.mark.parametrize(
    "quantity, accepted, expected",
    [case[1:] for case in CASES],
    ids=[case[0] for case in CASES],
)
def test_ingredient_amount(quantity: int | float | str, accepted: bool, expected: float | None) -> None:
    if accepted:
        ingredient = RecipeIngredient(quantity=quantity)
        assert ingredient.quantity == expected
        return

    with pytest.raises(ValidationError):
        RecipeIngredient(quantity=quantity)
