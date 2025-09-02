# Loan Eligibility API

Small Node.js + TypeScript service that evaluates loan applications

## Endpoints

- `POST /loan` (API key required via `x-api-key`)
- `GET /loan/:id` (API key required)

## Run locally

```bash
npm ci
npm run dev
```

Env vars (create `.env` if needed):

```bash
API_KEY=secret-key
PORT=3000
DB_PATH=./data.sqlite   # default :memory:
# set MOCK_CRIME_GRADE=A..F to bypass scraping and force a grade
MOCK_CRIME_GRADE=B
```

Example call:

```bash
curl -X POST http://localhost:3000/loan \    -H 'content-type: application/json' \    -H 'x-api-key: secret-key' \    -d '{
    "applicantName": "John Doe",
    "propertyAddress": "558 Carlisle Way Sunnyvale CA 94087",
    "creditScore": 720,
    "monthlyIncome": 6500,
    "requestedAmount": 150000,
    "loanTermMonths": 24
  }'
```

## Docker

```bash
docker build -t loan-api .
docker run --rm -p 3000:3000 -e API_KEY=secret-key loan-api
```

## Tests

```bash
npm test
```

## Design notes

- **Clean separation**: `eligibility.ts` is a pure function (easily unit-testable).  
- **Persistence**: SQLite via `better-sqlite3` (zero-config, file-based, OK in Docker).  
- **Validation**: Zod validates request bodies.  
- **Auth**: Static API key middleware on all routes.  
- **Crime agent**: `crimeAgent.ts` For reliability, set `MOCK_CRIME_GRADE` in `.env` for local/dev.  
- **Docker**: Multi-stage build keeps image small and production-only deps.  
