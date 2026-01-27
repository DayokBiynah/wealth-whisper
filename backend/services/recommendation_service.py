import os
from typing import Dict
from services.ml_model import predict_allocation


def generate_recommendation(cash: float, assets: Dict[str, float], risk_level: str):
    
    allocation = predict_allocation(cash, assets, risk_level)


    # Read news and adjust
    news_folder = os.path.join("data", "news")
    if os.path.exists(news_folder):
        for filename in os.listdir(news_folder):
            path = os.path.join(news_folder, filename)
            with open(path, "r") as file:
                text = file.read().lower()
                if "interest rates" in text:
                    allocation["bonds"] += 5
                    allocation["stocks"] -= 5
                if "volatility" in text:
                    allocation["crypto"] -= 5
                    allocation["stocks"] -= 5
                    allocation["bonds"] += 10

    # Prevent negative percentages
    for key in allocation:
        if allocation[key] < 0:
            allocation[key] = 0

    # Explanation
    if risk_level == "low":
        reason = "You chose low risk, so we prioritize stability and capital preservation."
    elif risk_level == "medium":
        reason = "You chose medium risk, so we balance growth and safety."
    else:
        reason = "You chose high risk, so we focus on higher growth opportunities."

    return {
        "allocation": allocation,
        "explanation": reason
    }
