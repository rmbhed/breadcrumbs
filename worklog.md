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
* Jest unit tests.

Completed 2026-03-30.

## Day 5: Repo cleanup and Terraform

* Filled in RecipeSourceService and tests.
  * Ordering of files to modify is: DTOs, Service (add injectable repo in constructor), controller, tests.
* Filled in stubs of all other services (plus actual find/findAll for household members)
* Terraform setup
  * add tf resources for what we already created manually.
  * amazon cred command: `aws sts get-caller-identity --profile breadcrumbs-dev`

Completed 2026-04-10.

# Week 2

## Day 1: Flask Scraper Service

Building a scraper to automatically get info from recipe sites.
* Flask project setup
* Flask scraper setup with recipe_scraper (what a cool library!)
* SQLAlchemy write layer for scraped data

Completed 2026-04-10.

## Day 2: SQS + Celery

* Set up SQS for DLQ and scraping queue.
* Set up Celery app and tasks.py.
* Make Celery not retry certain failures.
* Wire up the RecipeSource create method to fire off a request to the scraper.

Completed 2026-04-11.

## Day 3: NestJS -> Celery Handoff

* Add scrape trigger from NestJS.
* Add scrape status endpoint.

Problem... I think I wanted "recipe source" to be, like, NYT Cooking. And Recipe itself to have the pointer within. So multiple recipes should be able to share the same "source" but they can't right now. That might be a refactor to do later.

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