import React, { useState } from "react";
import { apiFetch } from "../utils/api";

export default function Signup({ onSuccess, onBack }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSignup() {
    setError("");

    const res = await apiFetch("/auth/signup", {
      method: "POST",
      body: JSON.stringify({
        name,
        email,
        password,
        personality: "calm", // ⭐ default personality
      }),
    });

    if (res?.user) {
      const user = {
        name: res.user.name,
        email: res.user.email,
        token: res.user.token,
        personality: "calm",
      };

      localStorage.setItem("user", JSON.stringify(user));
      onSuccess(user);
    } else {
      setError(res?.msg || "Signup failed");
    }
  }

  return (
    <div className="auth-container">
      <h3>Signup</h3>

      <div className="label">Name</div>
      <input className="input" value={name} onChange={(e) => setName(e.target.value)} />

      <div className="label">Email</div>
      <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />

      <div className="label">Password</div>
      <input
        className="input"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="primary-btn" onClick={handleSignup}>
        Signup
      </button>

      <button className="secondary-btn" onClick={onBack}>
        Back to Login
      </button>

      {error && <div className="error">{error}</div>}
    </div>
  );
}
