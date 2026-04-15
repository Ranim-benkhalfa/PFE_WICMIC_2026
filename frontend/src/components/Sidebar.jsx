import { Link } from "react-router-dom";

export default function Sidebar() {
  const role = localStorage.getItem("role");

  return (
    <div
      className="p-3 vh-100"
      style={{
        width: "220px",
        background: "var(--card)",
        borderRight: "1px solid #1f2937",
      }}
    >
      <h5 style={{ color: "#38bdf8" }}>Menu</h5>

      <ul className="list-unstyled mt-3">

        <li>
          <Link to="/dashboard">📊 Dashboard</Link>
        </li>

        {role === "Admin" && (
          <li>
            <Link to="/admin">👑 Admin Panel</Link>
          </li>
        )}

        {role === "Responsable_Production" && (
          <li>
            <Link to="/production">🏭 Production</Link>
          </li>
        )}

      </ul>
    </div>
  );
}