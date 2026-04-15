import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const nav = useNavigate();

  const register = async () => {
    try {
      await api.post("/register", {
        username,
        password,
      });

      setMsg("User created successfully");

      setTimeout(() => {
        nav("/");
      }, 1000);
    } catch (err) {
      setMsg("Error: user already exists or server error");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="w-card" style={{ width: "380px" }}>
        
        <h3 className="text-center mb-3" style={{ color: "#38bdf8" }}>
          WICMIC Register
        </h3>

        {msg && (
          <div className="alert alert-info py-2 text-center">
            {msg}
          </div>
        )}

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

        <button className="w-btn w-100 mt-2" onClick={register}>
          Register
        </button>

        <p className="text-center mt-3" style={{ fontSize: "14px" }}>
          Already have an account? <a href="/">Login</a>
        </p>
      </div>
    </div>
  );
}