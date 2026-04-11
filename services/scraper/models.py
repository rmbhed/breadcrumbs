from dataclasses import dataclass
from typing import Optional
from datetime import datetime

@dataclass
class ScrapedRecipe:
    title: str
    ingredients: list[str]
    cuisine: Optional[str]