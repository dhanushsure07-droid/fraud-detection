import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib

data = pd.read_csv("creditcard.csv")

X = data.drop("Class", axis=1)
y = data["Class"]

model = RandomForestClassifier()

model.fit(X, y)

joblib.dump(model, "backend/model.pkl")

print("Model trained successfully!")