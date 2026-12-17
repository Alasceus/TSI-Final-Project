from uuid import uuid4

import pytest
from pydantic import ValidationError

from mealie.schema.recipe.recipe_comments import RecipeCommentCreate


def test_s3_ub10_tc1_normal_comment():
    """S3-UB10-TC-1: A normal comment is accepted, and the text is kept as it is."""
    recipe_id = uuid4()
    comment = RecipeCommentCreate(recipe_id=recipe_id, text="Enak sekali!")

    assert comment.recipe_id == recipe_id
    assert comment.text == "Enak sekali!"


def test_s3_ub10_tc2_empty_comment():
    """S3-UB10-TC-2: An empty comment is refused with a ValidationError."""
    with pytest.raises(ValidationError):
        RecipeCommentCreate(recipe_id=uuid4(), text="")


def test_s3_ub10_tc3_whitespace_only_comment():
    """S3-UB10-TC-3: A comment with only spaces is refused with a ValidationError."""
    with pytest.raises(ValidationError):
        RecipeCommentCreate(recipe_id=uuid4(), text="   ")


def test_s3_ub10_tc4_trimmed_whitespace_comment():
    """S3-UB10-TC-4: Spaces before and after the text are removed."""
    comment = RecipeCommentCreate(recipe_id=uuid4(), text=" Enak! ")

    assert comment.text == "Enak!"


def test_s3_ub10_tc5_very_long_comment():
    """S3-UB10-TC-5: A comment of 5,000 characters is accepted in full."""
    long_text = "a" * 5000
    comment = RecipeCommentCreate(recipe_id=uuid4(), text=long_text)

    assert comment.text == long_text
    assert len(comment.text) == 5000