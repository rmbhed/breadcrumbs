# Week 1

## Day 1

AWS Setup:

* IAM Identity Center
* RDS instance created
* S3 bucket

Completed 2026-03-28.

## Day 2

Hour 1 — Project setup

Install the NestJS CLI: npm i -g @nestjs/cli
Scaffold the project: npx @nestjs/cli new breadcrumbs-api — it'll ask you to pick a package manager, go with npm
Get it running locally: npm run start:dev — you should see the NestJS startup logs and be able to hit http://localhost:3000 and get a "Hello World" response
Set up your .gitignore (node_modules, .env, dist) and initialize a git repo

Hour 2 — TypeORM + RDS connection

Install TypeORM and the PostgreSQL driver: npm install @nestjs/typeorm typeorm pg
Install config module: npm install @nestjs/config
Wire up your .env file to TypeORM in app.module.ts — this is where your RDS endpoint from today gets used for the first time
Verify the connection actually works — NestJS will log an error on startup if TypeORM can't reach RDS, so a clean startup means you're connected

Hour 3 — First three modules

Use the NestJS CLI to generate three modules: RecipeSource, Recipe, and HouseholdMember
Each gets a module, controller, and service scaffolded with nest generate resource
No real logic yet — just verify the structure looks right and the app still starts cleanly