// src/App.jsx
import { useState } from "react";
import ClientesPage  from "./pages/ClientesPage";
import VehiculosPage from "./pages/VehiculosPage";
import ServiciosPage from "./pages/ServiciosPage";
import "./App.css";

// ── SVG Icons ──────────────────────────────────────────
const IconoLlave = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none"
    stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77
      a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91
      a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const IconoCliente = ({ color = "#2563eb" }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const IconoAuto = ({ color = "#0e9f6e" }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" rx="2"/>
    <path d="M16 8h4l3 5v3h-7V8z"/>
    <circle cx="5.5" cy="18.5" r="2.5"/>
    <circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);

const IconoServicio = ({ color = "#7c3aed" }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>
  </svg>
);
// ────────────────────────────────────────────────────────

function App() {
  const [tab, setTab] = useState("clientes");

  return (
    <main className="contenedor">
      <header>
        <h1><IconoLlave /> Taller Mecánico</h1>
        <p>Sistema de Gestión de Servicios</p>
      </header>

      <nav className="tabs">
        <button
          className={tab === "clientes"  ? "tab activo" : "tab"}
          onClick={() => setTab("clientes")}
        >
          <IconoCliente color={tab === "clientes" ? "#2563eb" : "#64748b"} />
          Clientes
        </button>
        <button
          className={tab === "vehiculos" ? "tab activo" : "tab"}
          onClick={() => setTab("vehiculos")}
        >
          <IconoAuto color={tab === "vehiculos" ? "#2563eb" : "#64748b"} />
          Vehículos
        </button>
        <button
          className={tab === "servicios" ? "tab activo" : "tab"}
          onClick={() => setTab("servicios")}
        >
          <IconoServicio color={tab === "servicios" ? "#2563eb" : "#64748b"} />
          Servicios
        </button>
      </nav>

      <div className="contenido">
        {tab === "clientes"  && <ClientesPage />}
        {tab === "vehiculos" && <VehiculosPage />}
        {tab === "servicios" && <ServiciosPage />}
      </div>
    </main>
  );
}

export default App;
