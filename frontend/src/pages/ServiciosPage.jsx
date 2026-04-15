// src/pages/ServiciosPage.jsx
import { useEffect, useState } from "react";
import {
  getServicios, createServicio, updateServicio, deleteServicio,
  getVehiculos
} from "../services/api";

function ServiciosPage() {
  const [servicios,  setServicios]  = useState([]);
  const [vehiculos,  setVehiculos]  = useState([]);
  const [editando,   setEditando]   = useState(null);
  const [form, setForm] = useState({
    descripcion: "", costo: "", fecha: "", vehiculo_id: ""
  });

  const cargar = async () => {
    const [s, v] = await Promise.all([getServicios(), getVehiculos()]);
    setServicios(s.data);
    setVehiculos(v.data);
  };

  useEffect(() => { cargar(); }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      costo:       Number(form.costo),
      vehiculo_id: Number(form.vehiculo_id),
      fecha:       form.fecha || new Date().toISOString().slice(0, 10),
    };
    if (editando) {
      await updateServicio(editando.id, payload);
    } else {
      await createServicio(payload);
    }
    cargar();
    setEditando(null);
    setForm({ descripcion: "", costo: "", fecha: "", vehiculo_id: "" });
  };

  const handleEdit = (s) => {
    setEditando(s);
    setForm({ descripcion: s.descripcion, costo: s.costo, fecha: s.fecha, vehiculo_id: s.vehiculo_id });
  };

  const handleDelete = async (id) => {
    if (confirm("¿Eliminar servicio?")) { await deleteServicio(id); cargar(); }
  };

  return (
    <section>
      <h2>
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2
      M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41
      M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
  </svg>
  Gestión de Servicios
</h2>
      <form onSubmit={handleSubmit} className="form-card">
        <input name="descripcion" placeholder="Descripción del servicio" value={form.descripcion} onChange={handleChange} required />
        <input name="costo"  placeholder="Costo ($)"  value={form.costo}  onChange={handleChange} type="number" step="0.01" />
        <input name="fecha"  placeholder="Fecha"      value={form.fecha}  onChange={handleChange} type="date" />
        <select name="vehiculo_id" value={form.vehiculo_id} onChange={handleChange} required>
          <option value="">-- Selecciona vehículo --</option>
          {vehiculos.map((v) => (
            <option key={v.id} value={v.id}>{v.placa} — {v.marca} {v.modelo}</option>
          ))}
        </select>
        <button type="submit" className="btn-primary">
          {editando ? "✏️ Actualizar" : "➕ Registrar Servicio"}
        </button>
      </form>

      <table className="tabla">
        <thead>
          <tr>
            <th>ID</th><th>Descripción</th><th>Costo</th>
            <th>Fecha</th><th>Vehículo ID</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {servicios.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td><td>{s.descripcion}</td>
              <td>${s.costo}</td><td>{s.fecha}</td><td>{s.vehiculo_id}</td>
              <td>
                <button className="btn-edit" onClick={() => handleEdit(s)}>✏️</button>
                <button className="btn-del"  onClick={() => handleDelete(s.id)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default ServiciosPage;
