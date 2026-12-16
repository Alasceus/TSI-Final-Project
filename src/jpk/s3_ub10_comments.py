from uuid import uuid4

import pytest
from pydantic import ValidationError

from mealie.schema.recipe.recipe_comments import RecipeCommentCreate


def test_s3_ub10_tc1_normal_comment():
    """S3-UB10-TC-1: Komentar normal diterima dan teks tersimpan apa adanya."""
    recipe_id = uuid4()
    comment = RecipeCommentCreate(recipe_id=recipe_id, text="Enak sekali!")

    assert comment.recipe_id == recipe_id
    assert comment.text == "Enak sekali!"


def test_s3_ub10_tc2_empty_comment():
    """S3-UB10-TC-2: Komentar kosong ditolak dengan ValidationError."""
    with pytest.raises(ValidationError):
        RecipeCommentCreate(recipe_id=uuid4(), text="")


def test_s3_ub10_tc3_whitespace_only_comment():
    """S3-UB10-TC-3: Komentar yang hanya berisi spasi ditolak dengan ValidationError."""
    with pytest.raises(ValidationError):
        RecipeCommentCreate(recipe_id=uuid4(), text="   ")


def test_s3_ub10_tc4_trimmed_whitespace_comment():
    """S3-UB10-TC-4: Spasi di awal dan akhir teks otomatis dipangkas (strip)."""
    comment = RecipeCommentCreate(recipe_id=uuid4(), text=" Enak! ")

    assert comment.text == "Enak!"


def test_s3_ub10_tc5_very_long_comment():
    """S3-UB10-TC-5: Komentar sepanjang 5.000 karakter diterima utuh."""
    long_text = "a" * 5000
    comment = RecipeCommentCreate(recipe_id=uuid4(), text=long_text)

    assert comment.text == long_text
    assert len(comment.text) == 5000