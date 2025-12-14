import React, { useState } from "react";
import { apiFetch } from "../utils/api";

export default function Login({ onLoginSuccess, onSignupClick }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin() {
    setError("");

    const res = await apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });

    if (res?.token) {
      const user = {
  name: res.user.name,
  email: res.user.email,
  token: res.token
};


      localStorage.setItem("token", user.token);
      onLoginSuccess(user);
    } else {
      setError(res?.msg || "Login failed");
    }
  }

  return (
    <div className="auth-page">
      <h2>Login</h2>

      <div className="label">Email</div>
      <input
        className="input"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <div className="label">Password</div>
      <input
        className="input"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="primary-btn" onClick={handleLogin}>
        Login
      </button>

      {error && <div className="error">{error}</div>}

      <p className="switch-link" onClick={onSignupClick}>
        Create an account
      </p>
    </div>
  );
}
