import React, { useState } from "react";
import "../Login.css";

export default function Home() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    window.location.href = "/";
  };

  // PUT - Actualizar nombre
  const handleActualizar = async () => {
  if (!nuevoNombre) return;
  const response = await fetch(`http://localhost:3000/usuarios/${usuario.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre: nuevoNombre }),
  });
  const data = await response.json();
  localStorage.setItem("usuario", JSON.stringify(data.usuario));
  setMensaje("✓ Nombre actualizado correctamente");
};

const handleEliminar = async () => {
  await fetch(`http://localhost:3000/usuarios/${usuario.id}`, {
    method: "DELETE",
  });
  localStorage.removeItem("usuario");
  window.location.href = "/";
};

  return (
    <div className="page">
      <div className="card">
        <div className="icon">👋</div>
        <h1 className="title">BIENVENIDO</h1>
        <p className="subtitle">{usuario?.nombre}</p>
        <p className="hint">Has iniciado sesión correctamente</p>

        {mensaje && <div className="success-msg">{mensaje}</div>}

        {/* PUT */}
        <input
          type="text"
          placeholder="Nuevo nombre"
          value={nuevoNombre}
          onChange={(e) => setNuevoNombre(e.target.value)}
          className="input-field"
          style={{ marginBottom: "10px", paddingLeft: "16px" }}
        />
        <button className="login-btn" onClick={handleActualizar}>
          ACTUALIZAR NOMBRE
        </button>

        {/* DELETE */}
        <button
          className="login-btn"
          onClick={handleEliminar}
          style={{ background: "#ff4d4d", color: "#fff", marginTop: "10px" }}
        >
          ELIMINAR CUENTA
        </button>

        <button className="login-btn" onClick={handleLogout} style={{ marginTop: "10px" }}>
          CERRAR SESIÓN
        </button>
      </div>
    </div>
  );
}