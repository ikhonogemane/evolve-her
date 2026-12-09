# Evolve Her booking system

Website and booking system for **Evolve Her**, a women's sisterhood community in Kimberley.
Built by Lulafy Systems.

- `backend/`: Django 5.2 LTS + Django REST Framework API, PostgreSQL in production
- `frontend/`: Next.js 16 public site
- `render.yaml`: deploys everything to Render
- `.github/workflows/ci.yml`: runs lint, tests and a build on every push

The full plan (requirements, data model, screens, costs) lives in the project plan doc.

## Phase 1 (this commit): Foundation

| Part | What's done |
| --- | --- |
| Staff logins | Custom `User` with **Owner** and **Door** roles (guests never log in) |
| Events | `Event` + `ProgrammeItem` models with validation, early bird pricing, 50% deposit and balance-due date |
| Django admin | Add and edit events with a programme table inline |
| API | `GET /api/events/` (upcoming), `GET /api/events/?when=past`, `GET /api/events/<slug>/`, `GET /api/health/` |
| Data | `python manage.py load_2026_events` adds the 2026 experiences as past events |
| Website | Home, events list and event pages, light and dark mode, gallery, WhatsApp contact form |
| Privacy | Draft POPIA privacy notice at `/privacy` (Evolve Her must approve it before launch) |
| Quality | 12 backend tests, Ruff lint and format, ESLint, TypeScript checks, CI on GitHub |
| Accessibility | Checked with axe (WCAG 2 A and AA): no violations on any page, light or dark |

Online checkout, tickets, approvals and check-in come in Phases 2 to 4.

## Run it on your laptop

You need Python 3.12+ and Node 20+.

### 1. API (terminal 1)

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements-dev.txt
cp .env.example .env             # then set DJANGO_DEBUG=True
python manage.py migrate
python manage.py load_2026_events
python manage.py createsuperuser # your Owner login
python manage.py runserver
```

- API: http://localhost:8000/api/events/
- Admin: http://localhost:8000/admin/ (add an upcoming event, set its status to **Published**)

### 2. Website (terminal 2)

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## How we work

- `main` always works and is what Render deploys.
- Each change gets its own branch (`feature/checkout`, `fix/ticket-qr`) and a pull request.
- CI must pass before merging. Run the same checks on your laptop:

```bash
cd backend && ruff check . && ruff format --check . && python manage.py test
cd frontend && npm run lint && npm run typecheck && npm run build
```

- Commit messages say what changed and why, e.g. `feat(events): add early bird pricing`.

## Before launch (not code)

- Evolve Her approves the privacy notice wording and the data retention period
- Evolve Her confirms the photos on the site may be used (the women in them should agree)
- Real banking details and Scan to Pay QR are added in the admin (never in the code)

## Deploy to Render

1. Push this repo to GitHub.
2. On Render: **New > Blueprint**, choose the repo. It creates the API, the website and the database.
3. Fill in the values Render asks for (`DJANGO_ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, `NEXT_PUBLIC_API_URL`).
4. In the API's **Shell** tab: `python manage.py createsuperuser` and `python manage.py load_2026_events`.

Note: uploaded event images are kept on the server's disk for now. File storage (Cloudflare R2 or
Cloudinary) is set up in Phase 2, together with proof-of-payment uploads.
