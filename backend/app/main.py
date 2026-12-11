"""Fictional portfolio summary API. No real financial data or advice."""

import json
import os
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

APP_ENV = os.getenv("APP_ENV", "dev").lower()
if APP_ENV not in {"dev", "sit", "uat", "prod"}:
    raise ValueError("APP_ENV must be one of dev, sit, uat, prod")

DATA_PATH = Path(__file__).parents[1] / "data" / "portfolio.json"
DATA = json.loads(DATA_PATH.read_text(encoding="utf-8"))
app = FastAPI(title="Fictional Finance Dashboard API", version="0.1.0")
origins = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok", "environment": APP_ENV}


@app.get("/api/summary")
def summary() -> dict[str, object]:
    holdings = [
        {**holding, "market_value": round(holding["units"] * holding["price"], 2)}
        for holding in DATA["holdings"]
    ]
    return {
        "as_of": DATA["as_of"],
        "currency": "USD",
        "total_value": round(sum(item["market_value"] for item in holdings), 2),
        "holdings": holdings,
        "fictional_data": True,
        "disclaimer": "Fictional demonstration data only. Not financial advice.",
    }
