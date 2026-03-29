# Week 1

## Day 1

AWS Setup:

* IAM Identity Center
* RDS instance created
* S3 bucket

Completed 2026-03-28.

## Day 2

* Install NestJS
* Set up git repo
* Set up TypeORM and RDS connection with local Postgres container in Docker.
* Create first 3 modules (RecipeSource, Recipe, HouseholdMember) with NestJS CLI and fill in the entities.

Completed 2026-03-28.

## Day 3

* Add Ingredient, RecipeIngredient, DinnerLog, EaterRating, and DigestReport tables from schema defined. 
* Seed file created.

Completed 2026-03-29.

The goal is to have all 8 tables from the schema defined and verified in your local database, plus a seed file with realistic starting data.
* Hour 1 — Build the Ingredient and RecipeIngredient entities. RecipeIngredient is your first junction table — a many-to-many join between recipes and ingredients that also carries its own data (quantity and unit). It's a common and important pattern worth understanding well.
* Hour 2 — Build DinnerLog, EaterRating, and DigestReport. These are the heart of the app. The key design insight is that EaterRating hangs off DinnerLog (not Recipe directly) — because ratings are per meal event, not per recipe in the abstract.
* Hour 3 — Write a seed file that populates your database with realistic starting data: your actual household members, cookbooks you own, and a handful of recipes. You'll be looking at this data for the next 6 weeks, so make it real.