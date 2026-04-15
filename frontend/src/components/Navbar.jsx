import { useTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const nav = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    nav("/");
  };

  return (
    <nav
      className="d-flex justify-content-between align-items-center px-4 py-2 shadow-sm"
      style={{ background: "var(--card)" }}
    >
      {/* LOGO */}
      <div style={{ fontWeight: "bold", color: "#38bdf8" }}>
        WICMIC Denim
      </div>

      {/* ACTIONS */}
      <div className="d-flex gap-2">
        <button className="btn btn-sm btn-outline-primary" onClick={toggleTheme}>
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

        <button className="btn btn-sm btn-danger" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}