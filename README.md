# DemandOracle

DemandOracle simulates demand with a Poisson Monte Carlo model to surface expected load and percentiles.

## Quick start

```bash
python -m app.server --port 5173
```

Open http://localhost:5173

## API

- POST `/api/simulate` `{ "lambda": 8, "days": 30, "runs": 500 }`

