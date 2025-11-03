import { useState } from "react";
import UserForm from "../components/UserForm";
import VehicleForm from "../components/VehicleForm";
import DriverForm from "../components/DriverForm";
import UserTable from "../components/UserTable";
import VehicleTable from "../components/VehicleTable";
import DriverTable from "../components/DriverTable";

export default function AdminDashboard() {
  const [view, setView] = useState("usuarios");

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4 text-center">Panel de Administración</h1>

      {/* Botones de navegación */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setView("usuarios")}
          className={`px-4 py-2 rounded ${view === "usuarios" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
        >
          Usuarios
        </button>
        <button
          onClick={() => setView("vehiculos")}
          className={`px-4 py-2 rounded ${view === "vehiculos" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
        >
          Vehículos
        </button>
        <button
          onClick={() => setView("conductores")}
          className={`px-4 py-2 rounded ${view === "conductores" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
        >
          Conductores
        </button>
      </div>

      {/* Secciones según la vista */}
      {view === "usuarios" && (
        <section>
          <h2 className="text-xl font-semibold mb-2">Gestión de Usuarios</h2>
          <UserForm />
          <UserTable />
        </section>
      )}

      {view === "vehiculos" && (
        <section>
          <h2 className="text-xl font-semibold mb-2">Gestión de Vehículos</h2>
          <VehicleForm />
          <VehicleTable />
        </section>
      )}

      {view === "conductores" && (
        <section>
          <h2 className="text-xl font-semibold mb-2">Gestión de Conductores</h2>
          <DriverForm />
          <DriverTable />
        </section>
      )}
    </div>
  );
}
