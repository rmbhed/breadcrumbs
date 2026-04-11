from typing import Optional
from recipe_scrapers import scrape_me
from recipe_scrapers._exceptions import WebsiteNotImplementedError, NoSchemaFoundInWildMode
import re

UNITS = {
    'cup', 'cups', 'tablespoon', 'tablespoons', 'tbsp', 'tbsps',
    'teaspoon', 'teaspoons', 'tsp', 'tsps', 'ounce', 'ounces', 'oz',
    'pound', 'pounds', 'lb', 'lbs', 'gram', 'grams', 'g', 'kg',
    'liter', 'liters', 'ml', 'milliliter', 'milliliters',
    'clove', 'cloves', 'bunch', 'handful', 'pinch', 'dash',
    'slice', 'slices', 'piece', 'pieces', 'sprig', 'sprigs',
    'can', 'cans', 'package', 'packages', 'pkg',
}

def scrape_recipe(url: str) -> dict:
    try:
        scraper = scrape_me(url)
        return {
            'title': scraper.title(),
            'ingredients': [extract_ingredient_name(i) for i in scraper.ingredients()],
            'cuisine': _safe_cuisine(scraper),
        }
    except WebsiteNotImplementedError:
        scraper = scrape_me(url, wild_mode=True)
        return {
            'title': scraper.title(),
            'ingredients': [extract_ingredient_name(i) for i in scraper.ingredients()],
            'cuisine': _safe_cuisine(scraper),
        }
    
def _safe_cuisine(scraper) -> Optional[str]:
    try:
        return scraper.cuisine()
    except Exception:
        return None

def extract_ingredient_name(raw: str) -> str:
    # Remove parenthetical notes first
    cleaned = re.sub(r'\(.*?\)', '', raw).strip()
    # Remove leading quantities (numbers, fractions, ranges)
    cleaned = re.sub(r'^[\d\s\-\/\.¼½¾⅓⅔⅛⅜⅝⅞]+', '', cleaned).strip()
    # Remove leading unit if present
    words = cleaned.split()
    if words and words[0].lower() in UNITS:
        words = words[1:]
    # Take first 3 words as the name
    return ' '.join(words[:3]).lower().replace(',', '').strip('.')