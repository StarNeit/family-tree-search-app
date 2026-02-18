# Frontend

React + TypeScript + Tailwind CSS for "Who is my granddaddy?".

## Run

```bash
npm install
npm run dev
```

Set `VITE_API_URL` in `.env` to your backend base URL (default `http://localhost:8000`). No proxy; the app calls the backend directly.

## Pages

- **Family Tree** (`/`) — Search by identity number, view descendants tree (10 levels). "More…" adds 10 levels.
- **Root Ascendant** (`/root-ascendant`) — Search by identity number, view root ascendant.
