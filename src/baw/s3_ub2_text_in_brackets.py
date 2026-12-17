"""S3-UB2 Text in brackets: the Brute Parser moves text in brackets to the note and keeps the right amount, unit and food."""

import pytest

from mealie.services.parser_services.brute.process import parse

# The test cases of S3-UB2: (test case ID, text, amount, unit, food, note)
# In TC-5 the note is a tuple, because both remarks must appear, in any order.
CASES = [
    ("S3-UB2-TC-1", "1 onion (chopped)", 1.0, "", "onion", "chopped"),
    ("S3-UB2-TC-2", "2 cups (500 ml) milk", 2.0, "cups", "milk", "500 ml"),
    ("S3-UB2-TC-3", "1 can (400 g) tomatoes", 1.0, "can", "tomatoes", "400 g"),
    ("S3-UB2-TC-4", "1 (400 g) can tomatoes", 1.0, "can", "tomatoes", "400 g"),
    ("S3-UB2-TC-5", "1 cup butter (cold) (cubed)", 1.0, "cup", "butter", ("cold", "cubed")),
]


class FakeDataMatcher:
    """No unit is found in the database, so the fallback cannot take a word as a unit by accident."""

    def find_unit_match(self, token: str):
        return None


class FakeParser:
    data_matcher = FakeDataMatcher()


def check_note(actual: str, expected: str | tuple[str, ...]) -> None:
    if isinstance(expected, tuple):
        for remark in expected:
            assert remark in actual, f"the note {actual!r} does not contain {remark!r}"
    else:
        assert actual == expected


@pytest.mark.parametrize(
    "text, amount, unit, food, note",
    [case[1:] for case in CASES],
    ids=[case[0] for case in CASES],
)
def test_text_in_brackets(
    text: str,
    amount: float,
    unit: str,
    food: str,
    note: str | tuple[str, ...],
) -> None:
    result = parse(text, FakeParser())

    actual = {"amount": result.amount, "unit": result.unit, "food": result.food}
    expected = {"amount": amount, "unit": unit, "food": food}
    assert actual == expected

    check_note(result.note, note)
