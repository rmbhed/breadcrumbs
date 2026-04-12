from celery_app import celery
from scraper import scrape_recipe
from persistence import save_scraped_recipe, modify_recipe_scrape_status
from datetime import datetime, timezone
import logging
import urllib.error
from recipe_scrapers._exceptions import WebsiteNotImplementedError, NoSchemaFoundInWildMode


logger = logging.getLogger(__name__)

@celery.task(
    bind=True,
    max_retries=3,
    default_retry_delay=60,
    name='tasks.scrape_recipe_url',
)
def scrape_recipe_url(self, url: str, source_id: int):
    try:
        logger.info(f"Scraping {url} for source_id={source_id}")
        modify_recipe_scrape_status(source_id, 'scraping')
        scraped = scrape_recipe(url)
        result = save_scraped_recipe(
            scraped_recipe=scraped,
            source_id=source_id,
            scraped_at=datetime.now(timezone.utc),
        )
        modify_recipe_scrape_status(source_id, 'done')
        logger.info(f"Successfully scraped recipe_id={result['id']}")
        return result
    except urllib.error.URLError as exc:
        # Bad URL or DNS failure — not worth retrying
        modify_recipe_scrape_status(source_id, 'failed')
        logger.error(f"Invalid URL, will not retry: {url} — {exc}")
        return None
    except (WebsiteNotImplementedError, NoSchemaFoundInWildMode) as exc:
        # Site not supported — not worth retrying
        modify_recipe_scrape_status(source_id, 'failed')
        logger.error(f"Unsupported website, will not retry: {url} — {exc}")
        return None
    except Exception as exc:
        # Transient failure — retry
        modify_recipe_scrape_status(source_id, 'pending')
        logger.error(f"Scrape failed for {url}, retrying: {exc}")
        raise self.retry(exc=exc)