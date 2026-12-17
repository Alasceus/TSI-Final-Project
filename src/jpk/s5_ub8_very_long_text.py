from mealie.services.openai.content import (
    MAX_SOURCE_CONTENT_LENGTH,
    TRUNCATION_NOTICE,
    truncate_source_content,
    truncate_source_parts,
)


def test_s5_ub8_tc1_slightly_below_limit():
    """S5-UB8-TC-1: A text of 99,999 characters (just under the limit) is unchanged."""
    assert MAX_SOURCE_CONTENT_LENGTH == 100_000
    text = "a" * 99_999

    result = truncate_source_content(text)

    assert result == text


def test_s5_ub8_tc2_exact_at_limit():
    """S5-UB8-TC-2: A text of 100,000 characters (at the limit) is unchanged."""
    text = "a" * 100_000

    result = truncate_source_content(text)

    assert result == text


def test_s5_ub8_tc3_slightly_above_limit():
    """S5-UB8-TC-3: Of 100,001 characters, the first 100,000 are kept, followed by TRUNCATION_NOTICE."""
    text = ("a" * 100_000) + "b"

    result = truncate_source_content(text)

    assert result == ("a" * 100_000) + TRUNCATION_NOTICE
    assert result.endswith(TRUNCATION_NOTICE)


def test_s5_ub8_tc4_long_page_and_short_pasted_text():
    """S5-UB8-TC-4: A page of 150,000 characters is cut with TRUNCATION_NOTICE, and a text of 500 stays in full."""
    long_page = "p" * 150_000
    short_text = "t" * 500

    result_parts = truncate_source_parts([long_page, short_text])

    assert len(result_parts) == 2
    truncated_page, preserved_text = result_parts

    # The short pasted text is kept in full
    assert preserved_text == short_text
    assert len(preserved_text) == 500

    # The long page is cut and ends with TRUNCATION_NOTICE
    assert len(truncated_page) < len(long_page)
    assert truncated_page.endswith(TRUNCATION_NOTICE)