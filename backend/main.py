import os
from services.recommendation_service import generate_recommendation
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "Wealth Whisper backend is alive!"}

class RecommendInput(BaseModel):
    cash: float
    assets: Dict[str, float]
    risk_level: str

@app.post("/recommend")
def recommend(data: RecommendInput):
    return generate_recommendation(
        cash=data.cash,
        assets=data.assets,
        risk_level=data.risk_level
    )

