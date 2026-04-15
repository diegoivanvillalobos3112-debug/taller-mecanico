// src/services/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000",
});

// ── Clientes ──────────────────────────────
export const getClientes    = ()           => API.get("/clientes/");
export const createCliente  = (data)       => API.post("/clientes/", data);
export const updateCliente  = (id, data)   => API.put(`/clientes/${id}`, data);
export const deleteCliente  = (id)         => API.delete(`/clientes/${id}`);

// ── Vehículos ─────────────────────────────
export const getVehiculos   = ()           => API.get("/vehiculos/");
export const createVehiculo = (data)       => API.post("/vehiculos/", data);
export const updateVehiculo = (id, data)   => API.put(`/vehiculos/${id}`, data);
export const deleteVehiculo = (id)         => API.delete(`/vehiculos/${id}`);

// ── Servicios ─────────────────────────────
export const getServicios   = ()           => API.get("/servicios/");
export const createServicio = (data)       => API.post("/servicios/", data);
export const updateServicio = (id, data)   => API.put(`/servicios/${id}`, data);
export const deleteServicio = (id)         => API.delete(`/servicios/${id}`);
