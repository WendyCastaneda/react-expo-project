import React from 'react';
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Login.css";

export default function Login() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const [focusedField, setFocusedField] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setError("");

    if (!email || !password) {
      setError("Por favor completa todos los campos.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/usuarios/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          correo_acceso: email,
          contrasena: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Credenciales incorrectas.");
        return;
      }

      localStorage.setItem("usuario", JSON.stringify(data.usuario));
      navigate("/home");

    } catch (err) {
      setError("Error de conexión con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">

        <div className="icon">🔐</div>

        <h1 className="title">LOGIN</h1>
        <p className="subtitle">TO CONTINUE</p>

        {error && <div className="error-msg">⚠ {error}</div>}

        <div className="input-wrapper">
          <span className="input-icon">✉</span>
          <input
            type="email"
            placeholder="someone@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setFocusedField("email")}
            onBlur={() => setFocusedField(null)}
            className={`input-field ${focusedField === "email" ? "input-focused" : ""}`}
          />
        </div>

        <div className="input-wrapper">
          <span className="input-icon">🔒</span>
          <input
            type="password"
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setFocusedField("password")}
            onBlur={() => setFocusedField(null)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            className={`input-field ${focusedField === "password" ? "input-focused" : ""}`}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`login-btn ${loading ? "btn-loading" : ""}`}
        >
          {loading ? "INGRESANDO..." : "LOGIN"}
        </button>

      </div>
    </div>
  );
}