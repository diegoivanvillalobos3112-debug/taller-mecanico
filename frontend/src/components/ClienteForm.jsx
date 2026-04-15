// src/components/ClienteForm.jsx
import { useState } from "react";
import { createCliente, updateCliente } from "../services/api";

const IconGuardar = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
    <polyline points="17 21 17 13 7 13 7 21"/>
    <polyline points="7 3 7 8 15 8"/>
  </svg>
);

function ClienteForm({ editando, onGuardado }) {
  const [form, setForm] = useState(
    editando || { nombre: "", telefono: "", email: "" }
  );

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editando) {
      await updateCliente(editando.id, form);
    } else {
      await createCliente(form);
    }
    onGuardado();
    setForm({ nombre: "", telefono: "", email: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="form-card">
      <input
        name="nombre"
        placeholder="Nombre completo"
        value={form.nombre}
        onChange={handleChange}
        required
      />
      <input
        name="telefono"
        placeholder="Teléfono"
        value={form.telefono}
        onChange={handleChange}
      />
      <input
        name="email"
        placeholder="Correo electrónico"
        value={form.email}
        onChange={handleChange}
        style={{ gridColumn: "1 / -1" }}
      />
      <button type="submit" className="btn-primary">
        <IconGuardar />
        {editando ? "Actualizar Cliente" : "Registrar Cliente"}
      </button>
    </form>
  );
}

export default ClienteForm;
