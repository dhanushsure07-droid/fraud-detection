import { useEffect, useState } from "react";
import { api } from "../services/api";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, ArcElement,
  Tooltip, Legend
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const CHART_OPTS = {
  plugins: { legend: { labels: { color: "#a7f3d0", font: { family: "DM Mono", size: 11 } } } },
  scales: {
    x: { ticks: { color: "#6ee7b7", font: { size: 11 } }, grid: { color: "rgba(29,185,84,0.08)" } },
    y: { ticks: { color: "#6ee7b7", font: { size: 11 } }, grid: { color: "rgba(29,185,84,0.08)" } },
  },
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.stats(), api.history()])
      .then(([s, h]) => { setStats(s); setHistory(h); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div style={{ color: "var(--text-muted)", fontSize: 14 }}>Loading dashboard...</div>;
  }

  const s = stats || { total_transactions: 0, fraud_count: 0, legitimate_count: 0, fraud_rate: 0 };

  // Build bar chart from history (last 10)
  const last10 = history.slice(-10);
  const barData = {
    labels: last10.map(t => t.transaction_id || `#${t.id}`),
    datasets: [{
      label: "Fraud Probability %",
      data: last10.map(t => Math.round(t.fraud_probability * 100)),
      backgroundColor: last10.map(t =>
        t.fraud_probability > 0.7 ? "rgba(248,113,113,0.7)"
        : t.fraud_probability > 0.4 ? "rgba(251,191,36,0.7)"
        : "rgba(52,211,153,0.7)"
      ),
      borderRadius: 4,
    }]
  };

  const doughnutData = {
    labels: ["Legitimate", "Fraudulent"],
    datasets: [{
      data: [s.legitimate_count || 1, s.fraud_count || 0],
      backgroundColor: ["rgba(52,211,153,0.7)", "rgba(248,113,113,0.7)"],
      borderColor: ["rgba(52,211,153,0.3)", "rgba(248,113,113,0.3)"],
      borderWidth: 1,
    }]
  };

  const donutOpts = {
    plugins: { legend: { labels: { color: "#a7f3d0", font: { family: "DM Mono", size: 11 } } } }
  };

  return (
    <div>
      <div className="page-header">
        <h2 className="page-title">Dashboard</h2>
        <p className="page-subtitle">Overview of fraud detection activity and model performance.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Analyzed</div>
          <div className="stat-value accent">{s.total_transactions}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Fraud Detected</div>
          <div className="stat-value danger">{s.fraud_count}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Legitimate</div>
          <div className="stat-value safe">{s.legitimate_count}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Fraud Rate</div>
          <div className="stat-value" style={{ color: s.fraud_rate > 20 ? "var(--danger)" : "var(--warn)" }}>
            {s.fraud_rate}%
          </div>
        </div>
      </div>

      {s.total_transactions === 0 ? (
        <div className="card" style={{ textAlign: "center", padding: 48, color: "var(--text-muted)" }}>
          <div style={{ fontSize: 13 }}>No transactions analyzed yet. Go to Predict to get started.</div>
        </div>
      ) : (
        <div className="grid-2">
          <div className="card">
            <div className="section-title">Recent Fraud Probability (Last 10)</div>
            <Bar data={barData} options={{ ...CHART_OPTS, maintainAspectRatio: true }} />
          </div>
          <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div className="section-title" style={{ width: "100%" }}>Transaction Breakdown</div>
            <div style={{ maxWidth: 260, width: "100%" }}>
              <Doughnut data={doughnutData} options={donutOpts} />
            </div>
          </div>
        </div>
      )}

      <div className="card" style={{ marginTop: 24 }}>
        <div className="section-title">Model Information</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, fontSize: 13, color: "var(--text-secondary)" }}>
          <div>
            <div style={{ color: "var(--text-muted)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>Algorithm</div>
            <div style={{ fontFamily: "var(--mono)" }}>Random Forest Classifier</div>
          </div>
          <div>
            <div style={{ color: "var(--text-muted)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>Test Split</div>
            <div style={{ fontFamily: "var(--mono)" }}>80% train / 20% test</div>
          </div>
          <div>
            <div style={{ color: "var(--text-muted)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>Estimators</div>
            <div style={{ fontFamily: "var(--mono)" }}>100 trees</div>
          </div>
        </div>
      </div>
    </div>
  );
}
