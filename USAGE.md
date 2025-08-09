Usage (Local Dev)

Prereqs
- Node 18+
- Python 3.12+
- uv installed

1) Backend: offline pretraining
- Copy `backend/.env.example` -> `backend/.env` and fill Supabase envs (or set `USE_FAKE_DB=true`).
- From `backend/`: `./train_offline.sh`

2) Backend: start API
- From `backend/`: `./start.sh`

3) Frontend: start SPA
- From `frontend/`: `./start.sh`
- Visit `http://localhost:5173`

Test the adaptation
- Click 👍 on a few sci‑fi looking books; the next list shifts toward similar titles/authors.
- Observe Status line: like rate and last reward update instantly.


