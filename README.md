# Orbit AI Chat

A small full-stack chat app with a Next.js App Router frontend and a FastAPI
backend that calls the OpenAI Chat Completions API.

## Project structure

```text
backend/
  main.py
  requirements.txt
  .env.example
frontend/
  src/
    app/
    components/
  package.json
```

## Run the backend

Python 3.10 or newer is recommended.

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

Add your key to `backend/.env` as `OPENAI_API_KEY=...`, then start the API from
the `backend/` directory:

```bash
uvicorn main:app --reload
```

The API listens on `http://localhost:8000`. `GET /health` checks availability;
the chat endpoint is `POST /api/chat`. Set `OPENAI_MODEL` to change the default
model (`gpt-4o-mini`) and `FRONTEND_ORIGINS` to a comma-separated list of
allowed frontend origins.

## Run the frontend

In another terminal:

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Set
`NEXT_PUBLIC_API_URL` in `frontend/.env.local` if the backend runs elsewhere.

Never commit `backend/.env` or put an API key in a `NEXT_PUBLIC_` variable.
