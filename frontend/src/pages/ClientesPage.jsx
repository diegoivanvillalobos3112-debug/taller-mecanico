// src/pages/ClientesPage.jsx
import { useEffect, useState } from "react";
import { getClientes } from "../services/api";
import ClienteForm from "../components/ClienteForm";
import ClienteList from "../components/ClienteList";

function ClientesPage() {
  const [clientes, setClientes]   = useState([]);
  const [editando, setEditando]   = useState(null);

  const cargar = async () => {
    const { data } = await getClientes();
    setClientes(data);
  };

  useEffect(() => { cargar(); }, []);

  return (
    <section>
<h2>
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
  Gestión de Clientes
</h2>
      <ClienteForm
        editando={editando}
        onGuardado={() => { cargar(); setEditando(null); }}
      />
      <ClienteList
        clientes={clientes}
        onEditar={setEditando}
        onActualizar={cargar}
      />
    </section>
  );
}

export default ClientesPage;
