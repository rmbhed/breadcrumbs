from airflow import DAG
from airflow.operators.python import PythonOperator
from datetime import datetime, timedelta, timezone
import os

default_args = {
    'owner': 'breadcrumbs',
    'retries': 1,
    'retry_delay': timedelta(minutes=5),
}

def fetch_recent_logs(**context):
    from sqlalchemy import create_engine, text
    import pandas as pd

    db_url = (
        f"postgresql://{os.environ['DB_USER']}:{os.environ['DB_PASSWORD']}"
        f"@{os.environ['DB_HOST']}:{os.environ['DB_PORT']}/{os.environ['DB_NAME']}"
    )
    engine = create_engine(db_url)

    week_ago = (datetime.now(timezone.utc) - timedelta(days=7)).date()

    query = text("""
        SELECT
            dl.id as log_id,
            dl."cookedOn" as cooked_on,
            r.name as recipe_name,
            r."cuisineTag" as cuisine_tag,
            rs.title as source_title,
            rs.type as source_type,
            er.stars,
            hm.name as eater_name,
            ri_ing.name as ingredient_name
        FROM dinner_log dl
        JOIN recipe r ON dl."recipeId" = r.id
        JOIN recipe_source rs ON r."sourceId" = rs.id
        LEFT JOIN eater_rating er ON er."dinnerLogId" = dl.id
        LEFT JOIN household_member hm ON er."memberId" = hm.id
        LEFT JOIN recipe_ingredient ri ON ri."recipeId" = r.id
        LEFT JOIN ingredient ri_ing ON ri."ingredientId" = ri_ing.id
        WHERE dl."cookedOn" >= :week_ago
    """)

    with engine.connect() as conn:
        df = pd.read_sql(query, conn, params={'week_ago': week_ago})

    context['ti'].xcom_push(key='logs_json', value=df.to_json())

def compute_aggregations(**context):
    import pandas as pd
    import json

    logs_json = context['ti'].xcom_pull(key='logs_json', task_ids='fetch_recent_logs')
    df = pd.read_json(logs_json)

    if df.empty:
        context['ti'].xcom_push(key='aggregations', value=json.dumps({
            'week_of': str(datetime.now(timezone.utc).date()),
            'top_ingredients': [],
            'source_rankings': [],
            'eater_avg_ratings': [],
            'total_dinners': 0,
        }))
        return
    # Top ingredients by frequency
    ingredient_counts = (
        df[df['ingredient_name'].notna()]
        .groupby('ingredient_name')['log_id']
        .nunique()
        .sort_values(ascending=False)
        .head(10)
        .reset_index()
        .rename(columns={'log_id': 'dinner_count'})
    )

    # Source rankings by avg rating and cook count
    source_rankings = (
        df[df['stars'].notna()]
        .groupby(['source_title', 'source_type'])
        .agg(
            avg_rating=('stars', 'mean'),
            cook_count=('log_id', 'nunique')
        )
        .round({'avg_rating': 2})
        .sort_values('avg_rating', ascending=False)
        .reset_index()
    )

    # Average rating per eater
    eater_ratings = (
        df[df['stars'].notna()]
        .groupby('eater_name')
        .agg(
            avg_rating=('stars', 'mean'),
            dinner_count=('log_id', 'nunique')
        )
        .round({'avg_rating': 2})
        .reset_index()
    )

    aggregations = {
        'week_of': str(datetime.now(timezone.utc).date()),
        'total_dinners': int(df['log_id'].nunique()),
        'top_ingredients': ingredient_counts.to_dict(orient='records'),
        'source_rankings': source_rankings.to_dict(orient='records'),
        'eater_avg_ratings': eater_ratings.to_dict(orient='records'),
    }

    context['ti'].xcom_push(key='aggregations', value=json.dumps(aggregations))

def write_to_s3(**context):
    import boto3
    import json

    aggregations_json = context['ti'].xcom_pull(key='aggregations', task_ids='compute_aggregations')
    bucket = os.environ['S3_BUCKET']
    week_of = datetime.now(timezone.utc).date()
    key = f"digests/{week_of}/data.json"

    s3 = boto3.client('s3', region_name=os.environ.get('AWS_DEFAULT_REGION', 'us-east-1'))
    s3.put_object(
        Bucket=bucket,
        Key=key,
        Body=aggregations_json,
        ContentType='application/json',
    )

    print(f"Written digest to s3://{bucket}/{key}")
    context['ti'].xcom_push(key='s3_key', value=key)

with DAG(
    dag_id='weekly_digest_prep',
    default_args=default_args,
    description='Weekly dinner digest aggregation',
    schedule_interval='0 20 * * 0',  # Every Sunday at 8pm
    start_date=datetime(2026, 1, 1),
    catchup=False,
    tags=['breadcrumbs', 'digest'],
) as dag:

    fetch_logs = PythonOperator(
        task_id='fetch_recent_logs',
        python_callable=fetch_recent_logs,
    )

    compute_aggs = PythonOperator(
        task_id='compute_aggregations',
        python_callable=compute_aggregations,
    )

    write_s3 = PythonOperator(
        task_id='write_to_s3',
        python_callable=write_to_s3,
    )

    fetch_logs >> compute_aggs >> write_s3