## Book Recommendation System (React + FastAPI + Deep RL Bandit + Supabase)

Stack
- Frontend: React (Vite)
- Backend: FastAPI + PyTorch
- DB: Supabase (books, users, interactions, models)

Setup
- Backend
  - cd backend
  - cp .env.example .env and set `SUPABASE_URL`, `SUPABASE_KEY` (optional `SUPABASE_DB_URL`) or set `USE_FAKE_DB=true` for local only
  - ./train_offline.sh
  - ./start.sh
- Frontend
  - cd frontend
  - cp .env.example .env
  - ./start.sh

Docs
- See `docs/API.md`, `docs/DESIGN.md`, and `USAGE.md`.

Scripts
- `backend/scripts/import_books.py` — imports CSV and computes embeddings

Optional: Supabase Local
- You can run Supabase locally via their CLI (recommended). This repo includes code to create tables programmatically when `SUPABASE_DB_URL` is provided.


