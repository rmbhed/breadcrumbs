from sqlalchemy import create_engine, Column, Integer, String, Text, Boolean, Date, DateTime, Enum, ForeignKey
from sqlalchemy.orm import declarative_base, sessionmaker, relationship
from dotenv import load_dotenv
import os
import enum

load_dotenv()

DATABASE_URL = (
    f"postgresql://{os.getenv('DB_USER')}:{os.getenv('DB_PASSWORD')}"
    f"@{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_NAME')}"
)

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

class RecipeSource(Base):
    __tablename__ = 'recipe_source'
    id = Column(Integer, primary_key=True)
    type = Column(String, nullable=False)
    title = Column(String, nullable=False)
    author = Column(String)
    url = Column(String)
    pageNumber = Column(Integer)

class Recipe(Base):
    __tablename__ = 'recipe'
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    cuisineTag = Column(String)
    sourceId = Column(Integer, ForeignKey('recipe_source.id'))
    scrapedAt = Column(DateTime, nullable=True)
    scrapeStatus = Column(String, nullable=True)
    source = relationship('RecipeSource')

class Ingredient(Base):
    __tablename__ = 'ingredient'
    id = Column(Integer, primary_key=True)
    name = Column(String, unique=True, nullable=False)
    category = Column(String)

class RecipeIngredient(Base):
    __tablename__ = 'recipe_ingredient'
    id = Column(Integer, primary_key=True)
    recipeId = Column(Integer, ForeignKey('recipe.id'))
    ingredientId = Column(Integer, ForeignKey('ingredient.id'))
    quantity = Column(String)
    unit = Column(String)
    recipe = relationship('Recipe')
    ingredient = relationship('Ingredient')

def get_session():
    return SessionLocal()