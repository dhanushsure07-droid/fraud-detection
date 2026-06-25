import { useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { path: "/", label: "Home", icon: "◈" },
  { path: "/predict", label: "Predict", icon: "⟡" },
  { path: "/upload", label: "Upload Dataset", icon: "↑" },
  { path: "/dashboard", label: "Dashboard", icon: "▦" },
  { path: "/history", label: "History", icon: "≡" },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h1>FraudShield</h1>
        <span>Detection System</span>
      </div>
      <nav>
        <ul className="nav-list">
          {navItems.map((item) => (
            <li key={item.path}>
              <div
                className={`nav-link ${location.pathname === item.path ? "active" : ""}`}
                onClick={() => navigate(item.path)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </div>
            </li>
          ))}
        </ul>
      </nav>
      <div style={{ padding: "0 24px", marginTop: "auto" }}>
        <div style={{ fontSize: 11, color: "var(--text-muted)", borderTop: "1px solid var(--border)", paddingTop: 16 }}>
          <div style={{ marginBottom: 4, fontFamily: "var(--mono)" }}>API: localhost:5000</div>
          <div>v1.0.0</div>
        </div>
      </div>
    </aside>
  );
}
