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

## Day 4

* Created DinnerLog controller and service endpoint (tested with Postman).
* Set up date/time filtering in DinnerLog findAll.

Hour 2 — GET /dinner-logs with eager-loaded relations so you get the full object graph back (recipe, source, ratings, member names) in one call
Hour 3 — First Jest unit tests for the DinnerLogService

## Day 5: Repo cleanup and Terraform

Hour 1 — First Jest unit tests

Write unit tests for DinnerLogService using Jest's mocking utilities
Mock the TypeORM repository so tests don't need a real database
Test the create and findAll methods
Run npm run test and get to green



Hour 2 — General review and cleanup

Review all 8 entities for anything that feels off
Make sure all modules have TypeOrmModule.forFeature() wired correctly
Check that the seed script is idempotent (safe to run twice without creating duplicate data)
Tidy up any TODO comments or dead code left by the CLI scaffolding



Hour 3 — Terraform intro

Install Terraform CLI (brew install terraform on Mac)
Create infrastructure/main.tf, variables.tf, and outputs.tf
Write Terraform resources describing what you already built manually: aws_vpc, aws_subnet, aws_security_group, aws_db_instance, aws_s3_bucket
Run terraform init and terraform plan — the goal is a clean plan that describes your existing infrastructure, not to actually apply anything yet

# Week 2

## Day 1: Flask Scraper Service

Hour 1 — Flask project setup

Create services/scraper/ directory in your monorepo
Set up a Python virtual environment and install dependencies: Flask, recipe-scrapers, SQLAlchemy, psycopg2, python-dotenv
Create a basic Flask app with a health check endpoint
Verify it runs locally on port 5001


Hour 2 — Recipe scraper endpoint

Install and explore the recipe-scrapers library — it handles parsing recipe websites automatically
Build POST /scrape — accepts a URL, uses recipe-scrapers to extract title, ingredients, and cuisine
Return structured JSON: title, ingredients list, cuisine tag, source URL
Test it manually against a real Feasting at Home URL and an NYT Cooking URL


Hour 3 — SQLAlchemy write layer

Define SQLAlchemy models mirroring your NestJS entities (Recipe, Ingredient, RecipeIngredient)
Wire up a database session using your existing local Docker Postgres
After a successful scrape, write the recipe and ingredients to the database
Verify the data appears in psql after a test scrape

## Day 2: SQS + Celery

Hour 1 — AWS SQS setup

In the AWS console, provision a standard SQS queue: breadcrumbs-scrape-queue
Provision a dead-letter queue (DLQ): breadcrumbs-scrape-dlq
Configure the main queue to send failed messages to the DLQ after 3 attempts
Note down the queue URL — you'll need it for Celery config


Hour 2 — Celery wiring

Install Celery and the SQS transport: celery, celery[sqs], boto3
Configure Celery to use SQS as the broker in your Flask app
Convert the scrape logic into a Celery task: scrape_recipe.delay(url)
Test that posting a URL enqueues a message visible in the SQS console


Hour 3 — End-to-end test

Run the Celery worker locally: celery -A app.celery worker
POST a URL to your Flask endpoint and watch the Celery worker pick it up
Verify the scraped recipe and ingredients land in your local Postgres
Deliberately cause a failure (bad URL) and verify the message ends up in the DLQ

## Day 3: NestJS -> Celery Handoff



Hour 1 — NestJS scrape trigger

Add a scrapeUrl method to RecipeSourceService in NestJS
When a new RecipeSource of type url is created, call the Flask /scrape endpoint via HTTP (use @nestjs/axios)
Store the recipe source first, then fire the scrape request asynchronously — don't make the user wait for it


Hour 2 — Scrape status endpoint

Add a scrape_status column to the Recipe entity: pending | scraping | done | failed
NestJS endpoint: GET /recipes/:id/scrape-status
Flask worker updates the status in Postgres as it progresses through the scrape
Test the full flow: POST a URL to NestJS → status starts as pending → worker runs → status becomes done


Hour 3 — Integration testing

Test with several real URLs: a Feasting at Home recipe, an NYT Cooking recipe, and a bad URL
Verify ingredients are populated correctly for each
Check the DLQ in the AWS console for the failed URL
Fix any data quality issues (missing cuisine tag, weird ingredient formatting)

## Day 4: Airflow DAG

Hour 1 — Airflow local setup

Install Airflow locally using the official pip install with constraints
Run airflow standalone to get a local Airflow instance with the web UI
Navigate to localhost:8080 and log in — explore the UI
Understand the DAG file structure: DAGs live in a dags/ folder


Hour 2 — Write the weekly digest DAG

Create dags/weekly_digest_prep.py
Task 1 (fetch_recent_logs): query the last 7 days of dinner_log rows via SQLAlchemy
Task 2 (compute_aggregations): use Pandas to compute top ingredients, average ratings per recipe source, most cooked cuisine
Task 3 (write_to_s3): write the aggregated JSON to your S3 bucket under digests/YYYY-MM-DD/data.json
Set the DAG schedule to @weekly


Hour 3 — Test the DAG locally

Trigger the DAG manually from the Airflow UI
Watch each task execute in the task log view
Verify the JSON file appears in your S3 bucket
Fix any task failures — common issues are SQLAlchemy connection strings and S3 permissions

## Day 5: MWAA Developent