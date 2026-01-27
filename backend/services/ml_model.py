import os
import joblib
import numpy as np

# Load trained model once at startup
MODEL_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "ml", "wealth_whisper_model.pkl")
)

model = joblib.load(MODEL_PATH)


def predict_allocation(cash, assets, risk_level):
    total = cash + sum(assets.values())
    cash_ratio = cash / total if total > 0 else 0

    risk_map = {
        "low": 0,
        "medium": 1,
        "high": 2
    }

    risk_num = risk_map.get(risk_level, 1)

    X = np.array([[cash_ratio, risk_num]])

    prediction = model.predict(X)[0]

    allocation = {
        "bonds": round(float(prediction[0]), 2),
        "index_funds": round(float(prediction[1]), 2),
        "stocks": round(float(prediction[2]), 2),
        "crypto": round(float(prediction[3]), 2),
    }

    return allocation
