import { useState, useRef } from "react";
import { api } from "../services/api";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const inputRef = useRef();

  const handleFile = (f) => {
    if (f && f.name.endsWith(".csv")) {
      setFile(f);
      setResult(null);
      setError("");
    } else {
      setError("Please upload a CSV file.");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleTrain = async () => {
    if (!file) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await api.train(file);
      setResult(res);
    } catch (err) {
      setError(err.response?.data?.error || "Training failed. Check backend is running.");
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="page-header">
        <h2 className="page-title">Upload Dataset</h2>
        <p className="page-subtitle">Upload a CSV transaction dataset to train the fraud detection model.</p>
      </div>

      <div className="grid-2">
        <div>
          <div className="card">
            <div className="section-title">Upload CSV</div>
            <div
              className={`upload-zone ${dragging ? "dragover" : ""}`}
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => inputRef.current.click()}
            >
              <div style={{ fontSize: 28, color: "var(--green-accent)", opacity: 0.6 }}>↑</div>
              <div className="upload-zone-text">
                {file ? (
                  <span style={{ color: "var(--green-accent)" }}>{file.name}</span>
                ) : (
                  <>Drag & drop CSV or <span style={{ color: "var(--green-accent)" }}>click to browse</span></>
                )}
              </div>
              <div className="text-muted mt-8" style={{ fontSize: 12 }}>Only .csv files supported</div>
            </div>
            <input
              ref={inputRef}
              type="file"
              accept=".csv"
              style={{ display: "none" }}
              onChange={e => handleFile(e.target.files[0])}
            />

            {file && (
              <div style={{ marginTop: 16, padding: "10px 14px", background: "var(--input-bg)", borderRadius: 8, border: "1px solid var(--border)", fontSize: 13, fontFamily: "var(--mono)", color: "var(--text-muted)" }}>
                <div>{file.name}</div>
                <div>{(file.size / 1024).toFixed(1)} KB</div>
              </div>
            )}

            <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
              <button className="btn btn-primary" onClick={handleTrain} disabled={!file || loading}>
                {loading ? "Training Model..." : "Train Model"}
              </button>
              {file && (
                <button className="btn btn-outline" onClick={() => { setFile(null); setResult(null); }}>
                  Clear
                </button>
              )}
            </div>

            {error && (
              <div style={{ marginTop: 14, padding: "10px 14px", background: "var(--danger-bg)", borderRadius: 8, fontSize: 13, color: "var(--danger)" }}>
                {error}
              </div>
            )}
          </div>
        </div>

        <div>
          {result ? (
            <div className="card result-safe" style={{ background: "var(--safe-bg)", border: "1px solid rgba(52,211,153,0.25)" }}>
              <div className="result-title" style={{ color: "var(--safe)" }}>Model Trained Successfully</div>
              <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  ["Accuracy", `${(result.accuracy * 100).toFixed(2)}%`],
                  ["Total Records", result.total_records?.toLocaleString() || "—"],
                  ["Fraud Samples", result.fraud_count?.toLocaleString() || "—"],
                  ["Legit Samples", result.legitimate_count?.toLocaleString() || "—"],
                ].map(([k, v]) => (
                  <div key={k} className="stat-card" style={{ padding: 16 }}>
                    <div className="stat-label">{k}</div>
                    <div className="stat-value accent" style={{ fontSize: 20 }}>{v}</div>
                  </div>
                ))}
              </div>
              <div className="text-muted mt-16" style={{ fontSize: 13 }}>
                Model saved as model.pkl. Go to the Predict page to start analyzing transactions.
              </div>
            </div>
          ) : (
            <div className="card">
              <div className="section-title">Dataset Requirements</div>
              {[
                ["Format", "CSV with header row"],
                ["Target Column", "'Class' — 0 (legit) or 1 (fraud)"],
                ["Features", "Numerical columns (V1–V28, Amount, Time)"],
                ["Min Rows", "Recommended 1,000+ for reliable training"],
                ["Compatible", "Kaggle 'creditcard.csv' dataset"],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", gap: 16, marginBottom: 14, fontSize: 13 }}>
                  <span style={{ fontFamily: "var(--mono)", color: "var(--green-accent)", minWidth: 100, fontSize: 11 }}>{k}</span>
                  <span style={{ color: "var(--text-secondary)" }}>{v}</span>
                </div>
              ))}

              <div style={{ marginTop: 20, padding: "12px 16px", background: "var(--input-bg)", borderRadius: 8, fontFamily: "var(--mono)", fontSize: 11.5, color: "var(--text-muted)", border: "1px solid var(--border)" }}>
                Time,V1,V2,...,V28,Amount,Class<br />
                0,-1.35,-0.07,...,2.53,149.62,0<br />
                0,1.19,0.26,...,0.16,2.69,1
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
