from flask import Flask, jsonify, request
from dotenv import load_dotenv
from scraper import scrape_recipe
from persistence import save_scraped_recipe
from tasks import scrape_recipe_url

import os

load_dotenv()

app = Flask(__name__)

@app.route('/health')
def health():
    return jsonify({'status': 'ok', 'service': 'breadcrumbs-scraper'})

@app.route('/scrape', methods=['POST'])
def scrape():
    data = request.get_json()
    if not data or 'url' not in data:
       return jsonify({'error': 'url is requred'}) , 400
    if 'source_id' not in data:
        return jsonify({'error': 'source_id is required'}), 400

    url = data['url']
    source_id = data['source_id']

    task = scrape_recipe_url.delay(url, source_id)

    return jsonify({
        'task_id': task.id,
        'status': 'queued',
        'url': url,
        'source_id': source_id,
    })


if __name__ == '__main__':
    port = int(os.getenv('FlASK_PORT', 5001))
    app.run(port=port, debug=True)