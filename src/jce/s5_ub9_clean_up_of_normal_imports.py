# S5-UB9 Clean-up of normal imports (Tester: JCE)
# Imports a ready-made recipe, and checks when the AI step runs and what is left of the recipe.

from types import SimpleNamespace
from uuid import uuid4

import pytest

from mealie.lang.providers import get_locale_provider
from mealie.schema.group.ai_providers import AIProviderSettingsOut, AIProviderSummary  # Mealie's AI settings
from mealie.schema.recipe.recipe import RecipeDraft
from mealie.services.scraper import recipe_scraper
from mealie.services.scraper.recipe_scraper import RecipeScraper  # Mealie's import
from mealie.services.scraper.scraped_extras import ScrapedExtras

IMPORTED = "As on the website"
TIDIED = "Tidied by the AI"


class FakeImport:
    """The fake import. It returns a ready-made recipe, as if it was read from a website without AI."""

    is_fallback = False
    uses_ai = False

    def __init__(self, *args, **kwargs):
        pass

    def can_scrape(self):
        return True

    async def parse(self, **kwargs):
        return RecipeDraft(name="Soto", description=IMPORTED), ScrapedExtras()


class FakeAI:
    """The fake AI step. It remembers whether it ran. It changes the description, or gives an error."""

    def __init__(self, fails):
        self.fails = fails
        self.ran = False

    async def run(self, context):
        self.ran = True
        if self.fails:
            raise RuntimeError("The AI does not answer")
        context.draft_recipe.description = TIDIED


def ai_settings(ai_on, clean_up_on):
    """Mealie's settings, with or without a main provider, and with the clean-up on or off."""
    provider = AIProviderSummary(id=uuid4(), name="Test AI")
    return AIProviderSettingsOut(
        providers=[provider],
        default_provider_id=provider.id if ai_on else None,
        audio_provider_id=None,
        image_provider_id=None,
        enrich_non_ai_imports=clean_up_on,
    )


@pytest.fixture
def import_recipe(monkeypatch):
    """Imports the recipe. Returns the recipe, and whether the AI step ran."""

    async def run(ai_on, clean_up_on, ai_fails=False):
        ai = FakeAI(ai_fails)
        monkeypatch.setattr(recipe_scraper, "RecipeImportWorkflow", lambda steps: ai)
        monkeypatch.setattr(recipe_scraper, "OpenAIService", lambda repos: None)

        settings = ai_settings(ai_on, clean_up_on)
        database = SimpleNamespace(
            scoped_group_id=uuid4(),
            group_ai_provider_settings=SimpleNamespace(get_one=lambda group_id: settings),
        )
        mealie_import = RecipeScraper(database, get_locale_provider(None), scrapers=[FakeImport])
        recipe, _ = await mealie_import.scrape("https://example.com/soto", html="<html></html>")
        return recipe, ai.ran

    return run


async def test_s5_ub9_tc_1_ai_on_clean_up_on(import_recipe):
    recipe, ai_ran = await import_recipe(ai_on=True, clean_up_on=True)

    assert ai_ran
    assert recipe.name == "Soto"
    assert recipe.description == TIDIED


async def test_s5_ub9_tc_2_ai_on_clean_up_off(import_recipe):
    recipe, ai_ran = await import_recipe(ai_on=True, clean_up_on=False)

    assert not ai_ran
    assert recipe.name == "Soto"
    assert recipe.description == IMPORTED


async def test_s5_ub9_tc_3_ai_off(import_recipe):
    recipe, ai_ran = await import_recipe(ai_on=False, clean_up_on=True)

    assert not ai_ran
    assert recipe.name == "Soto"
    assert recipe.description == IMPORTED


async def test_s5_ub9_tc_4_ai_fails(import_recipe):
    recipe, ai_ran = await import_recipe(ai_on=True, clean_up_on=True, ai_fails=True)

    assert ai_ran
    assert recipe.name == "Soto"
    assert recipe.description == IMPORTED
