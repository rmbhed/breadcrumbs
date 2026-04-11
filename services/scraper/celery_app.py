from celery import Celery
from dotenv import load_dotenv
import os

load_dotenv()

celery = Celery('breadcrumbs-scraper')

celery.conf.update(
    broker_url=f"sqs://",
    broker_transport_options={
        'region': os.getenv('AWS_DEFAULT_REGION', 'us-east1'),
        'predefined_queues': {
            'breadcrumbs-scrape-queue': {
                'url': os.getenv('SQS_QUEUE_URL'),
            }
        }
    },
    task_default_queue='breadcrumbs-scrape-queue',
    task_serializer='json',
    result_backend=None,
)

celery.conf.update(
    broker_url=f"sqs://",
    broker_transport_options={
        'region': os.getenv('AWS_DEFAULT_REGION', 'us-east-1'),
        'predefined_queues': {
            'breadcrumbs-scrape-queue': {
                'url': os.getenv('SQS_QUEUE_URL'),
            }
        }
    },
    task_default_queue='breadcrumbs-scrape-queue',
    task_serializer='json',
    result_backend=None,
    include=['tasks'],
)