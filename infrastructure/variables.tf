variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "us-east-1"
}

variable "db_password" {
  description = "RDS master password"
  type        = string
  sensitive   = true
}

variable "project" {
  description = "Project name used for resource naming"
  type        = string
  default     = "breadcrumbs"
}

variable "assets_bucket_name" {
  description = "S3 bucket name for Breadcrumbs assets"
  type        = string
  default     = "breadcrumbs-assets-rmbh-768102455419-us-east-1-an"
}