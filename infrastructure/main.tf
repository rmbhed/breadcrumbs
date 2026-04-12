terraform {
    required_providers {
        aws = {
            source = "hashicorp/aws"
            version = "~> 5.0"
        }
    }
}

provider "aws" {
    region = var.aws_region
    profile = "breadcrumbs-dev"
}

# VPC
data "aws_vpc" "breadcrumbs" {
    filter {
        name = "tag:Name"
        values = ["breadcrumbs-vpc"]
    }
}

# Subnets
data "aws_subnet" "public" {
    filter {
        name = "tag:Name"
        values = ["breadcrumbs-subnet-public1-us-east-1a"]
    }
}
data "aws_subnet" "private_1a" {
    filter {
        name = "tag:Name"
        values = ["breadcrumbs-subnet-private1-us-east-1a"]
    }
}
data "aws_subnet" "private_1b" {
    filter {
        name = "tag:Name"
        values = ["breadcrumbs-subnet-private-1b"]
    }
}

# Security groups
data "aws_security_group" "app" {
  filter {
    name   = "group-name"
    values = ["breadcrumbs-app-sg"]
  }
}

data "aws_security_group" "db" {
  filter {
    name   = "group-name"
    values = ["breadcrumbs-db-sg"]
  }
}

# S3 bucket
data "aws_s3_bucket" "assets" {
  bucket = var.assets_bucket_name
}

# RDS instance
data "aws_db_instance" "breadcrumbs" {
  db_instance_identifier = "${var.project}-db"
}

resource "aws_sqs_queue" "scrape_dlq" {
  name = "breadcrumbs-scrape-dlq"
}

resource "aws_sqs_queue" "scrape_queue" {
  name                       = "breadcrumbs-scrape-queue"
  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.scrape_dlq.arn
    maxReceiveCount     = 3
  })
}