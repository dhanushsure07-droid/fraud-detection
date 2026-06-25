import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="page-header">
        <div className="text-muted" style={{ fontSize: 12, fontFamily: "var(--mono)", marginBottom: 10, color: "var(--green-accent)" }}>
          ML-POWERED · REAL-TIME · FINANCIAL SECURITY
        </div>
        <h1 className="page-title" style={{ fontSize: 30, lineHeight: 1.2 }}>
          Credit Card Fraud<br />Detection System
        </h1>
        <p className="page-subtitle" style={{ marginTop: 10, maxWidth: 480, lineHeight: 1.7 }}>
          Machine learning models trained to identify suspicious transactions.
          Upload your dataset, run predictions, and monitor fraud patterns from one place.
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          <button className="btn btn-primary" onClick={() => navigate("/predict")}>
            Run Prediction
          </button>
          <button className="btn btn-outline" onClick={() => navigate("/upload")}>
            Upload Dataset
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32 }}>
        {[
          { label: "Accuracy", value: "~97%", sub: "Random Forest model" },
          { label: "Models Available", value: "3", sub: "RF · Logistic · Isolation" },
          { label: "Detection", value: "Real-time", sub: "Per-transaction scoring" },
        ].map((item) => (
          <div key={item.label} className="stat-card">
            <div className="stat-label">{item.label}</div>
            <div className="stat-value accent">{item.value}</div>
            <div className="text-muted mt-8">{item.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="section-title">How It Works</div>
          {[
            ["1. Upload", "Provide a labeled transaction CSV with a 'Class' column."],
            ["2. Train", "The system trains a Random Forest classifier on your data."],
            ["3. Predict", "Submit transactions to get instant fraud probability scores."],
            ["4. Monitor", "View trends and history on the dashboard."],
          ].map(([step, desc]) => (
            <div key={step} style={{ marginBottom: 16, display: "flex", gap: 14 }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--green-accent)", minWidth: 56, paddingTop: 2 }}>{step}</div>
              <div style={{ fontSize: 13.5, color: "var(--text-secondary)", lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="section-title">Features</div>
          {[
            "Real-time fraud probability scoring",
            "Risk level classification (Low / Medium / High)",
            "CSV dataset upload and model training",
            "Transaction history tracking",
            "Dashboard with fraud statistics",
            "Multi-model comparison support",
          ].map((f) => (
            <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span style={{ color: "var(--green-accent)", fontSize: 12 }}>◆</span>
              <span style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>{f}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <div className="section-title">Dataset Format</div>
        <p style={{ fontSize: 13.5, color: "var(--text-secondary)", marginBottom: 12 }}>
          The system expects a CSV file with numerical transaction features and a <code style={{ fontFamily: "var(--mono)", color: "var(--green-accent)", fontSize: 12 }}>Class</code> column
          (0 = legitimate, 1 = fraud). Compatible with the standard Kaggle Credit Card Fraud dataset.
        </p>
        <div style={{ background: "var(--input-bg)", borderRadius: 8, padding: "12px 16px", fontFamily: "var(--mono)", fontSize: 12, color: "var(--text-muted)", border: "1px solid var(--border)" }}>
          Time, V1, V2, V3, ... V28, Amount, Class<br />
          0, -1.359, -0.072, 2.536, ..., 149.62, 0<br />
          0, 1.191, 0.266, 0.166, ..., 2.69, 1
        </div>
      </div>
    </div>
  );
}
