# FraudShield - Credit Card Fraud Detection System

A full-stack ML application for real-time credit card fraud detection.

## Stack
- **Backend**: Python + Flask + Scikit-learn (Random Forest)
- **Frontend**: React + Chart.js
- **Theme**: Dark green gradient, DM Sans + DM Mono fonts

---

## Setup

### Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

Backend runs at: http://localhost:5000

### Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs at: http://localhost:3000

---

## Usage

1. **Home** — Overview and dataset format reference
2. **Upload Dataset** — Upload a labeled CSV to train the model
3. **Predict** — Enter transaction values or load sample data
4. **Dashboard** — View fraud stats and charts
5. **History** — Browse all analyzed transactions

## Dataset Format

CSV with columns: `Time, V1, V2, ..., V28, Amount, Class`

`Class`: 0 = legitimate, 1 = fraudulent

Compatible with the [Kaggle Credit Card Fraud dataset](https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud).

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/predict` | Predict transaction |
| POST | `/train` | Upload CSV and train model |
| GET | `/history` | Get prediction history |
| GET | `/stats` | Get fraud statistics |
# fraud-detetction
