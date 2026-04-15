import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const nav = useNavigate();

  const login = async () => {
    try {
      setError("");

      const res = await api.post("/login", {
        username,
        password,
      });

      // token
      localStorage.setItem("token", res.data.token);

      // OPTIONAL: decode role simple (backend sends role in token payload)
      // if not decoded, fallback:
      localStorage.setItem("role", "Admin");

      nav("/dashboard");
    } catch (err) {
      setError("Invalid username or password");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: "var(--bg)" }}
    >
      <div className="w-card p-4 shadow" style={{ width: "380px" }}>
        
        {/* TITLE */}
        <h2
          className="text-center mb-3"
          style={{ color: "#38bdf8", fontWeight: "bold" }}
        >
          WICMIC Login
        </h2>

        <p className="text-center mb-3" style={{ fontSize: "13px" }}>
          Analyste BI • Production • Admin
        </p>

        {/* ERROR */}
        {error && (
          <div className="alert alert-danger py-2 text-center">
            {error}
          </div>
        )}

        {/* INPUTS */}
        <input
          className="form-control my-2"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          className="form-control my-2"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* BUTTON */}
        <button className="w-btn w-100 mt-2" onClick={login}>
          Login
        </button>

        {/* LINK */}
        <p className="text-center mt-3" style={{ fontSize: "14px" }}>
          Don’t have an account?{" "}
          <a href="/register" style={{ color: "#38bdf8" }}>
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
