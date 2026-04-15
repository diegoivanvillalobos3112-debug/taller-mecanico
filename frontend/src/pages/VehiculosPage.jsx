// src/pages/VehiculosPage.jsx
import { useEffect, useState } from "react";
import {
  getVehiculos, createVehiculo, updateVehiculo, deleteVehiculo,
  getClientes
} from "../services/api";

function VehiculosPage() {
  const [vehiculos, setVehiculos] = useState([]);
  const [clientes,  setClientes]  = useState([]);
  const [editando,  setEditando]  = useState(null);
  const [form, setForm] = useState({
    placa: "", marca: "", modelo: "", anio: "", cliente_id: ""
  });

  const cargar = async () => {
    const [v, c] = await Promise.all([getVehiculos(), getClientes()]);
    setVehiculos(v.data);
    setClientes(c.data);
  };

  useEffect(() => { cargar(); }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, anio: Number(form.anio), cliente_id: Number(form.cliente_id) };
    if (editando) {
      await updateVehiculo(editando.id, payload);
    } else {
      await createVehiculo(payload);
    }
    cargar();
    setEditando(null);
    setForm({ placa: "", marca: "", modelo: "", anio: "", cliente_id: "" });
  };

  const handleEdit = (v) => {
    setEditando(v);
    setForm({ placa: v.placa, marca: v.marca, modelo: v.modelo, anio: v.anio, cliente_id: v.cliente_id });
  };

  const handleDelete = async (id) => {
    if (confirm("¿Eliminar vehículo?")) { await deleteVehiculo(id); cargar(); }
  };

  return (
    <section>
      <h2>
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="#0e9f6e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" rx="2"/>
    <path d="M16 8h4l3 5v3h-7V8z"/>
    <circle cx="5.5" cy="18.5" r="2.5"/>
    <circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
  Gestión de Vehículos
</h2>
      <form onSubmit={handleSubmit} className="form-card">
        <input name="placa"  placeholder="Placa"  value={form.placa}  onChange={handleChange} required />
        <input name="marca"  placeholder="Marca"  value={form.marca}  onChange={handleChange} />
        <input name="modelo" placeholder="Modelo" value={form.modelo} onChange={handleChange} />
        <input name="anio"   placeholder="Año"    value={form.anio}   onChange={handleChange} type="number" />
        <select name="cliente_id" value={form.cliente_id} onChange={handleChange} required>
          <option value="">-- Selecciona cliente --</option>
          {clientes.map((c) => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>
        <button type="submit" className="btn-primary">
          {editando ? "✏️ Actualizar" : "➕ Registrar Vehículo"}
        </button>
      </form>

      <table className="tabla">
        <thead>
          <tr>
            <th>ID</th><th>Placa</th><th>Marca</th>
            <th>Modelo</th><th>Año</th><th>Cliente ID</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {vehiculos.map((v) => (
            <tr key={v.id}>
              <td>{v.id}</td><td>{v.placa}</td><td>{v.marca}</td>
              <td>{v.modelo}</td><td>{v.anio}</td><td>{v.cliente_id}</td>
              <td>
                <button className="btn-edit" onClick={() => handleEdit(v)}>✏️</button>
                <button className="btn-del"  onClick={() => handleDelete(v.id)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default VehiculosPage;
