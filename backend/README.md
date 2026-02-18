# Backend

## Run

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py runserver
```

## Environment (.env)

- `SECRET_KEY` (required in production)
- `DATABASE_URL` (optional; SQLite used if unset)
- `ALLOWED_HOSTS` (default: localhost,127.0.0.1)

## API

Base: `http://localhost:8000/`  
Docs: `http://localhost:8000/api-docs`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/family-tree/?identity_number=&depth=10` | Descendants tree |
| GET | `/root-ascendant/?identity_number=` | Root ascendant |
| POST | `/persons/` | Create person (body: identity_number, name, surname, birth_date?, father?, mother?) |

## Commands

- `python manage.py populate_family_tree` — load test data
- `python manage.py makemigrations persons` — create migrations
