output "vpc_id" {
  description = "VPC ID"
  value       = data.aws_vpc.breadcrumbs.id
}

output "rds_endpoint" {
  description = "RDS instance endpoint"
  value       = data.aws_db_instance.breadcrumbs.endpoint
}

output "assets_bucket_name" {
  description = "S3 assets bucket name"
  value       = data.aws_s3_bucket.assets.id
}

output "app_security_group_id" {
  description = "Application security group ID"
  value       = data.aws_security_group.app.id
}

output "db_security_group_id" {
  description = "Database security group ID"
  value       = data.aws_security_group.db.id
}