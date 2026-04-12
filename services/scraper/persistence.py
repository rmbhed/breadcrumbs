from typing import Optional
from database import get_session, Recipe, Ingredient, RecipeIngredient, RecipeSource
from scraper import extract_ingredient_name
from models import ScrapedRecipe
from sqlalchemy.exc import IntegrityError
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

def save_scraped_recipe(scraped_recipe: ScrapedRecipe, source_id: int, scraped_at: Optional[datetime] = None) -> Recipe:
    session = get_session()
    try:
        # Find the existing recipe source
        source = session.query(RecipeSource).filter_by(id=source_id).first()
        if not source:
            raise ValueError(f"RecipeSource #{source_id} not found")

        # Create or find the recipe
        recipe = session.query(Recipe).filter_by(name=scraped_recipe.title, sourceId=source_id).first()
        if not recipe:
            recipe = Recipe(name=scraped_recipe.title, cuisineTag=scraped_recipe.cuisine, sourceId=source_id, scrapedAt=scraped_at)
            session.add(recipe)
            session.flush()  # get the recipe.id without committing
        else:
            recipe.cuisineTag = scraped_recipe.cuisine
            recipe.scrapedAt = scraped_at
            session.flush()
            # Delete existing ingredient links so we can re-add fresh ones
            session.query(RecipeIngredient).filter_by(recipeId=recipe.id).delete()
            session.flush()
            
        # Create or find each ingredient and link to recipe
        for raw in scraped_recipe.ingredients:
            name = extract_ingredient_name(raw)
            if not name:
                continue
            ingredient = session.query(Ingredient).filter_by(name=name).first()
            if not ingredient:
                ingredient = Ingredient(name=name, category=None)
                session.add(ingredient)
                session.flush()

            # Only add the link if it doesn't already exist
            existing_link = session.query(RecipeIngredient).filter_by(
                recipeId=recipe.id,
                ingredientId=ingredient.id
            ).first()

            if not existing_link:
                link = RecipeIngredient(
                    recipeId=recipe.id,
                    ingredientId=ingredient.id,
                    quantity=None,
                    unit=None,
                )
                session.add(link)

        session.commit()

        return {'id': recipe.id, 'name': recipe.name}
    except Exception as e:
        session.rollback()
        raise e
    finally:
        session.close()

def modify_recipe_scrape_status(source_id: int, status: str):
    session = get_session()
    try:
        recipe = session.query(Recipe).filter_by(sourceId=source_id).first()
        logger.info(f"_update_scrape_status: source_id={source_id}, found recipe={recipe}")
        if recipe:
            # We expect that it may not exist sometimes, if it's the recipe's first scrape.
            recipe.scrapeStatus = status
            session.commit()
    except Exception as e:
        session.rollback()
        raise e
    finally:
        session.close()
