# Poisson Demand Simulator

![Python](https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white)

Poisson Demand Simulator simulates demand with a Poisson Monte Carlo model to surface expected load and percentiles.

## Quick start

```bash
python -m poisson_demand_simulator.server --port 5173
```

Open http://localhost:5173

## API

- POST `/api/simulate` `{ "lambda": 8, "days": 30, "runs": 500 }`

