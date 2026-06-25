import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.history()
      .then(setHistory)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ color: "var(--text-muted)" }}>Loading...</div>;

  return (
    <div>
      <div className="page-header">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="page-title">Transaction History</h2>
            <p className="page-subtitle">All transactions analyzed by the fraud detection model.</p>
          </div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--text-muted)" }}>
            {history.length} record{history.length !== 1 ? "s" : ""}
          </div>
        </div>
      </div>

      <div className="card">
        {history.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0", color: "var(--text-muted)", fontSize: 13 }}>
            No transactions yet. Go to the Predict page to analyze transactions.
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Transaction</th>
                  <th>Status</th>
                  <th>Risk</th>
                  <th>Fraud Probability</th>
                </tr>
              </thead>
              <tbody>
                {[...history].reverse().map((t) => (
                  <tr key={t.id}>
                    <td style={{ color: "var(--text-muted)" }}>#{t.id}</td>
                    <td>{t.transaction_id}</td>
                    <td>
                      <span className={`badge ${t.fraud_prediction === 1 ? "badge-danger" : "badge-safe"}`}>
                        {t.status}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${t.risk_level === "High" ? "badge-danger" : t.risk_level === "Medium" ? "badge-warn" : "badge-safe"}`}>
                        {t.risk_level}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div className="prob-bar-wrap" style={{ width: 80, margin: 0 }}>
                          <div
                            className="prob-bar-fill"
                            style={{
                              width: `${Math.round(t.fraud_probability * 100)}%`,
                              background: t.fraud_probability > 0.7 ? "var(--danger)" : t.fraud_probability > 0.4 ? "var(--warn)" : "var(--safe)"
                            }}
                          />
                        </div>
                        <span style={{ color: "var(--text-muted)", fontSize: 12 }}>
                          {Math.round(t.fraud_probability * 100)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
