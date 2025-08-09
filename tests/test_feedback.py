from __future__ import annotations

import os
from pathlib import Path

from fastapi.testclient import TestClient

import sys
sys.path.append(str((Path(__file__).resolve().parents[1] / 'backend').resolve()))

import backend.main as backend_main


def setup_module(module):
    # Use in-memory DB for tests
    os.environ['USE_FAKE_DB'] = 'true'
    # Ensure embeddings exist by running offline pretrainer on a tiny slice
    data_dir = Path(__file__).resolve().parents[1] / 'backend' / 'data'
    data_dir.mkdir(parents=True, exist_ok=True)
    # If embeddings missing, fabricate a tiny set for test
    import numpy as np
    import json
    embs = np.random.randn(50, 64).astype('float32')
    np.save(data_dir / 'books_embeddings.npy', embs)
    isbn_to_index = {f'isbn{i}': i for i in range(50)}
    (data_dir / 'isbn_to_index.json').write_text(json.dumps(isbn_to_index))

    # Build service
    backend_main.service = backend_main.try_bootstrap_service()
    # Inject minimal catalog meta
    rows = [{
        'isbn': f'isbn{i}', 'title': f'Title {i}', 'author': 'Anon', 'publisher': 'P', 'year': '2000', 'image_url_m': ''
    } for i in range(50)]
    backend_main.service.set_catalog_meta(rows)


def test_feedback_updates_ranking():
    client = TestClient(backend_main.app)
    # Initial recs
    r1 = client.get('/recommend', params={'user_id': 'u', 'n': 10})
    r1.raise_for_status()
    recs1 = r1.json()
    first_isbn = recs1[0]['isbn']

    # Like top item
    fb = client.post('/feedback', json={'user_id': 'u', 'isbn': first_isbn, 'action': 'like'})
    fb.raise_for_status()
    recs2 = fb.json()['recommendations']

    # After liking, the same item should be either removed (because seen) or similar items move up; at least order should change
    assert recs2[0]['isbn'] != recs1[0]['isbn'] or recs2 != recs1


