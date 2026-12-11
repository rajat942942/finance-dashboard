# Fictional Finance Dashboard

A React dashboard backed by a FastAPI JSON service. Every company, holding, balance, and change shown in the app is fictional fixture data. **This project is not financial advice, does not connect to a bank or market-data service, and must not be used to make financial decisions.**

## Requirements and local setup

Requires Python 3.10+ and Node.js 20+.

```bash
# Terminal 1: API
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
python -m pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# Terminal 2: frontend
cd frontend
npm ci
npm run dev
```

Open the Vite URL (normally `http://localhost:5173`). The frontend proxies `/api` requests to `http://127.0.0.1:8000`; the backend docs are available at `/docs`.

Run checks:

```bash
cd backend && python -m pytest
cd ../frontend && npm test -- --run && npm run build
```

## Data and configuration

`backend/data/portfolio.json` is hand-authored fictional sample data. The API computes totals from the fixture and does not persist transactions. `APP_ENV` may be `dev`, `sit`, `uat`, or `prod`; `CORS_ORIGINS` is a comma-separated origin allowlist. Frontend `VITE_API_BASE_URL` optionally sets the API origin. Use deployment-specific variables and secret stores outside source control; no credentials are needed here.

`docker compose up --build` starts the API and frontend locally. This is a development/demo configuration, not a production deployment.

## Accessibility, intended use, and limitations

The interface uses headings, labeled sections, a semantic table, visible loading/error states, and responsive layout. These are implementation choices, not a formal accessibility certification. Figures are fabricated and do not represent market performance. There is no authentication, account data, persistence, or investment recommendation.

## AI-assisted disclosure

Initial code, fictional fixtures, documentation, and tests were AI-assisted and reviewed for consistency with local tests/builds. Validation covers backend responses, utility behavior, and frontend production compilation; it does not verify financial accuracy, external integrations, production security, or formal accessibility conformance. Review generated content and test any future data integration before use.

## License

MIT.
