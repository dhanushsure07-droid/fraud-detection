from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import joblib
import os
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import json

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

MODEL_PATH = "model.pkl"
HISTORY_PATH = "history.json"

def get_model():
    if os.path.exists(MODEL_PATH):
        return joblib.load(MODEL_PATH)
    return None

def load_history():
    if os.path.exists(HISTORY_PATH):
        with open(HISTORY_PATH, "r") as f:
            return json.load(f)
    return []

def save_history(history):
    with open(HISTORY_PATH, "w") as f:
        json.dump(history, f)

@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Fraud Detection API is running"})

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json["transaction"]

        if isinstance(data, str):
            data = [float(x.strip()) for x in data.split(",")]

        if len(data) == 29:
            data = [0] + data

        model = get_model()

        prediction = model.predict([data])[0]
        probability = model.predict_proba([data])[0][1]

        return jsonify({
            "prediction": int(prediction),
            "probability": float(probability)
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
@app.route("/train", methods=["POST"])
def train():
    try:
        file = request.files.get("file")
        if not file:
            return jsonify({"error": "No file uploaded"}), 400

        df = pd.read_csv(file)

        if "Class" not in df.columns:
            return jsonify({"error": "Dataset must have a 'Class' column"}), 400

        X = df.drop("Class", axis=1)
        y = df["Class"]

        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

        model = RandomForestClassifier(n_estimators=100, random_state=42)
        model.fit(X_train, y_train)

        y_pred = model.predict(X_test)
        accuracy = round(accuracy_score(y_test, y_pred), 4)

        joblib.dump(model, MODEL_PATH)

        return jsonify({
            "message": "Model trained successfully",
            "accuracy": accuracy,
            "total_records": len(df),
            "fraud_count": int(y.sum()),
            "legitimate_count": int((y == 0).sum())
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/history", methods=["GET"])
def history():
    return jsonify(load_history())

@app.route("/stats", methods=["GET"])
def stats():
    history = load_history()
    total = len(history)
    fraud = sum(1 for t in history if t["fraud_prediction"] == 1)
    legitimate = total - fraud

    return jsonify({
        "total_transactions": total,
        "fraud_count": fraud,
        "legitimate_count": legitimate,
        "fraud_rate": round(fraud / total * 100, 2) if total > 0 else 0
    })

if __name__ == "__main__":
    app.run(debug=True, port=5000)
