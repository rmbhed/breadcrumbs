import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import { RecipeSource, RecipeSourceType } from './recipe-source/entities/recipe-source.entity';
import { HouseholdMember, AgeGroup } from './household-member/entities/household-member.entity';
import { Recipe } from './recipe/entities/recipe.entity';
import { Ingredient } from './ingredient/entities/ingredient.entity';
import { RecipeIngredient } from './recipe-ingredient/entities/recipe-ingredient.entity';
import { DinnerLog } from './dinner-log/entities/dinner-log.entity';
import { EaterRating } from './eater-rating/entities/eater-rating.entity';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const sourceRepo = app.get(getRepositoryToken(RecipeSource));
  const memberRepo = app.get(getRepositoryToken(HouseholdMember));
  const existingMembers = await memberRepo.count();
  if (existingMembers > 0) {
    console.log('Database already seeded, skipping.');
    await app.close();
    return;
  }
  const recipeRepo = app.get(getRepositoryToken(Recipe));
  const ingredientRepo = app.get(getRepositoryToken(Ingredient));
  const recipeIngredientRepo = app.get(getRepositoryToken(RecipeIngredient));
  const dinnerLogRepo = app.get(getRepositoryToken(DinnerLog));
  const eaterRatingRepo = app.get(getRepositoryToken(EaterRating));

  // Household members
  const members = await memberRepo.save([
    { name: 'Rebecca', ageGroup: AgeGroup.ADULT, isActive: true },
    { name: 'John', ageGroup: AgeGroup.ADULT, isActive: true },
    { name: 'Arthur', ageGroup: AgeGroup.CHILD, isActive: true },
    { name: 'Ivy', ageGroup: AgeGroup.CHILD, isActive: true },
  ]);
  const [rebecca, john, arthur, ivy] = members;

  // Recipe sources
  const sources = await sourceRepo.save([
    { type: RecipeSourceType.BOOK, title: 'Oh She Glows', author: 'Angela Liddon' },
    { type: RecipeSourceType.BOOK, title: 'Dinner in One', author: 'Melissa Clark' },
    { type: RecipeSourceType.URL, title: 'Feasting at Home', url: 'https://www.feastingathome.com' },
    { type: RecipeSourceType.URL, title: 'NYT Cooking', url: 'https://cooking.nytimes.com' },
    { type: RecipeSourceType.MEMORY, title: 'From memory' },
  ]);
  const [ohSheGlows, dinnerInOne, feastingAtHome, nytCooking, fromMemory] = sources;

  // Recipes
  const recipes = await recipeRepo.save([
    { name: 'Indian lentil-cauliflower soup', source: ohSheGlows, cuisineTag: 'Indian' },
    { name: 'One-pan shrimp scampi with crispy gnocchi', source: nytCooking, cuisineTag: 'Italian' },
    { name: 'Farro with sausage and cider', source: dinnerInOne, cuisineTag: 'American' },
    { name: 'Steak sandwich', source: fromMemory, cuisineTag: 'American' },
    { name: 'Crispy chickpea bowl', source: ohSheGlows, cuisineTag: 'American' },
    { name: 'Roasted cauliflower tacos', source: feastingAtHome, cuisineTag: 'Mexican' },
  ]);
  const [lentilSoup, shrimpScampi, farro, steakSandwich] = recipes;

  // Ingredients
  const ingredients = await ingredientRepo.save([
    { name: 'cauliflower', category: 'produce' },
    { name: 'lentils', category: 'legumes' },
    { name: 'shrimp', category: 'protein' },
    { name: 'gnocchi', category: 'pasta' },
    { name: 'farro', category: 'grains' },
    { name: 'sausage', category: 'protein' },
    { name: 'cider', category: 'liquid' },
    { name: 'steak', category: 'protein' },
    { name: 'garlic', category: 'produce' },
    { name: 'lemon', category: 'produce' },
    { name: 'olive oil', category: 'pantry' },
  ]);
  const [cauliflower, lentils, shrimp, gnocchi, farro_ing, sausage, cider, steak, garlic, lemon, oliveOil] = ingredients;

  // Recipe ingredients
  await recipeIngredientRepo.save([
    { recipe: lentilSoup, ingredient: cauliflower, quantity: '1', unit: 'head' },
    { recipe: lentilSoup, ingredient: lentils, quantity: '1', unit: 'cup' },
    { recipe: lentilSoup, ingredient: garlic, quantity: '4', unit: 'cloves' },
    { recipe: shrimpScampi, ingredient: shrimp, quantity: '1', unit: 'lb' },
    { recipe: shrimpScampi, ingredient: gnocchi, quantity: '1', unit: 'lb' },
    { recipe: shrimpScampi, ingredient: garlic, quantity: '6', unit: 'cloves' },
    { recipe: shrimpScampi, ingredient: lemon, quantity: '1', unit: 'whole' },
    { recipe: shrimpScampi, ingredient: oliveOil, quantity: '3', unit: 'tbsp' },
    { recipe: farro, ingredient: farro_ing, quantity: '1.5', unit: 'cups' },
    { recipe: farro, ingredient: sausage, quantity: '1', unit: 'lb' },
    { recipe: farro, ingredient: cider, quantity: '1', unit: 'cup' },
    { recipe: steakSandwich, ingredient: steak, quantity: '1', unit: 'lb' },
  ]);

  // Dinner logs
  const logs = await dinnerLogRepo.save([
    { recipe: shrimpScampi, cookedOn: new Date('2026-03-27'), cookNotes: 'Gnocchi got really crispy, great texture', madeAgain: true },
    { recipe: lentilSoup, cookedOn: new Date('2026-03-28'), cookNotes: 'Added extra garam masala', madeAgain: false },
    { recipe: farro, cookedOn: new Date('2026-03-29'), cookNotes: 'First time making this', madeAgain: false },
  ]);
  const [shrimpLog, soupLog, farroLog] = logs;

  // Eater ratings
  await eaterRatingRepo.save([
    // Shrimp scampi — adults loved it, kids were skeptical of shrimp
    { dinnerLog: shrimpLog, member: rebecca, stars: 5, note: 'The crispy gnocchi was incredible', wouldAgain: true },
    { dinnerLog: shrimpLog, member: john, stars: 4, note: 'Really good weeknight meal', wouldAgain: true },
    { dinnerLog: shrimpLog, member: arthur, stars: 3, note: 'Too garlicky', wouldAgain: false },
    { dinnerLog: shrimpLog, member: ivy, stars: 2, note: 'I don\'t like shrimp', wouldAgain: false },

    // Lentil soup — adults liked it, kids not keen
    { dinnerLog: soupLog, member: rebecca, stars: 4, note: 'Hearty and warming', wouldAgain: true },
    { dinnerLog: soupLog, member: john, stars: 4, note: 'Good depth of flavor', wouldAgain: true },
    { dinnerLog: soupLog, member: arthur, stars: 3, note: 'It\'s okay', wouldAgain: false },
    { dinnerLog: soupLog, member: ivy, stars: 3, note: 'Too spicy', wouldAgain: false },

    // Farro — tonight, just Rebecca rating so far
    { dinnerLog: farroLog, member: rebecca, stars: 4, note: 'Really cozy, will make again in fall', wouldAgain: true },
    { dinnerLog: farroLog, member: john, stars: 4, note: 'Loved the cider flavor', wouldAgain: true },
    { dinnerLog: farroLog, member: arthur, stars: 3, note: 'The sausage was good at least', wouldAgain: false },
    { dinnerLog: farroLog, member: ivy, stars: 4, note: 'Surprisingly liked it!', wouldAgain: true },
  ]);

  console.log('Seeded successfully!');
  await app.close();
}

seed();