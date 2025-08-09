Design Overview

- Model: Deep contextual bandit with logistic loss.
  - Context: running user profile (EMA over liked/disliked book embeddings).
  - Item: PCA-reduced TF‑IDF embeddings computed offline.
  - Policy: MLP over concat([context, item]) -> score.

- Offline pretraining
  - Computes book text embeddings from `title + author + publisher + year` using TF‑IDF(max_features=5000) and PCA(64).
  - Saves to `backend/data/books_embeddings.npy` and mapping `isbn_to_index.json`.
  - Upserts books to Supabase with embedding JSON for persistence.

- Online learning
  - Feedback mapped to reward r ∈ {0,1}.
  - Update user profile towards (+) liked or slightly away from (−) disliked items.
  - One or two SGD steps on BCEWithLogitsLoss for stability and instant adaptation.

- Recommendation
  - Narrow candidates via dot-product between user profile and all item embeddings.
  - Score top‑K with the policy network; return top‑N.

- Persistence
  - Checkpoints saved periodically on demand (API wiring ready) to `backend/checkpoints/`.
  - Supabase tables: `books`, `users`, `interactions`, `models`.
  - Optional DDL via `SUPABASE_DB_URL` using psycopg; otherwise provide CLI/manual setup.

- Rationale
  - Contextual bandit provides real-time updates with minimal latency and complexity compared to full RL.
  - TF‑IDF + PCA is deterministic, local, and fast to compute without external downloads.


