// src/components/ClienteList.jsx
import { deleteCliente } from "../services/api";

const IconEditar = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const IconEliminar = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6M14 11v6"/>
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
);

function ClienteList({ clientes, onEditar, onActualizar }) {
  const handleDelete = async (id) => {
    if (confirm("¿Eliminar cliente?")) {
      await deleteCliente(id);
      onActualizar();
    }
  };

  return (
    <table className="tabla">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Teléfono</th>
          <th>Correo electrónico</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {clientes.length === 0 ? (
          <tr><td colSpan="5">Sin clientes registrados aún</td></tr>
        ) : (
          clientes.map((c) => (
            <tr key={c.id}>
              <td><strong>#{c.id}</strong></td>
              <td>{c.nombre}</td>
              <td>{c.telefono || "—"}</td>
              <td>{c.email || "—"}</td>
              <td>
                <button className="btn-edit" onClick={() => onEditar(c)}>
                  <IconEditar /> Editar
                </button>
                <button className="btn-del" onClick={() => handleDelete(c.id)}>
                  <IconEliminar /> Borrar
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default ClienteList;
