# S2-UB7 Cleaning imported data. Unit, backend: Pytest.
# Mealie file: mealie/services/scraper/cleaner.py, functions clean_yield(text), clean_time(text, translator),
# clean_tags(text).
# Test cases: docs/DELIVERABLE/1-test-scenarios/test-cases-wrp.md
from mealie.lang.providers import get_locale_provider
from mealie.services.scraper.cleaner import clean_tags, clean_time, clean_yield

# clean_time builds its words ("hour", "minutes") with Mealie's own English translator.
TRANSLATOR = get_locale_provider("en-US")


def test_s2_ub7_tc_1_servings():
    # "servings" marks the amount as servings, so yield stays empty.
    servings, amount, text = clean_yield("4 servings")
    assert servings == 4
    assert amount == 0
    assert text == ""


def test_s2_ub7_tc_2_yield():
    # "loaves" is not a servings word, so the amount becomes yield and servings stays empty.
    servings, amount, text = clean_yield("2 loaves")
    assert servings == 0
    assert amount == 2
    assert text == "loaves"


def test_s2_ub7_tc_3_time_code():
    # A time code is turned into readable text.
    assert clean_time("PT1H30M", TRANSLATOR) == "1 hour 30 minutes"


def test_s2_ub7_tc_4_time_as_text():
    # Text that is not a time code is kept as it is.
    assert clean_time("about 30 minutes", TRANSLATOR) == "about 30 minutes"


def test_s2_ub7_tc_5_tags_with_commas():
    # One text with commas is split into separate tags, each with a capital first letter.
    assert clean_tags("soup, quick, easy") == ["Soup", "Quick", "Easy"]


def test_s2_ub7_tc_6_missing_data():
    # Missing data gives empty values, without an error.
    servings, amount, text = clean_yield(None)
    assert servings == 0
    assert amount == 0
    assert text == ""
    assert clean_time(None, TRANSLATOR) is None
    assert clean_tags(None) == []
