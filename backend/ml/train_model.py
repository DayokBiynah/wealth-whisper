import os
import pandas as pd
from sklearn.linear_model import LinearRegression
import joblib

# Show where Python is running from
print("Running from:", os.getcwd())

# Fake training data
data = {
    "cash_ratio": [0.8, 0.6, 0.4, 0.2, 0.1],
    "risk": [0, 0, 1, 2, 2],  # 0=low, 1=medium, 2=high
    "bonds": [60, 50, 30, 15, 10],
    "index_funds": [25, 30, 40, 35, 30],
    "stocks": [10, 15, 20, 35, 40],
    "crypto": [5, 5, 10, 15, 20]
}

df = pd.DataFrame(data)

X = df[["cash_ratio", "risk"]]
y = df[["bonds", "index_funds", "stocks", "crypto"]]

model = LinearRegression()
model.fit(X, y)

# FORCE absolute path so there is NO ambiguity
model_path = os.path.abspath(os.path.join("ml", "wealth_whisper_model.pkl"))

joblib.dump(model, model_path)

print(" Model trained and saved to:")
print(model_path)
