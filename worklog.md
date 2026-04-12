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

Completed 2026-04-12.

## Day 4: Airflow DAG

* Set up airflow, it is buggy.
* Had to use Docker, so... that.
* Add a DAG for weekly digests.

Completed 2026-04-12.

## Day 5: MWAA Developent