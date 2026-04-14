import { FiltrosState, MODALIDADES, NIVELES } from "../models/Participante";

interface FiltrosProps {
  filtros: FiltrosState;
  setFiltros: React.Dispatch<React.SetStateAction<FiltrosState>>;
  onLimpiarFiltros: () => void;
}

function Filtros({ filtros, setFiltros, onLimpiarFiltros }: FiltrosProps) {
  return (
    <section className="bg-white shadow rounded-xl p-6 mb-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <h2 className="text-2xl font-semibold text-slate-700">Filtros de búsqueda</h2>
        <button type="button" onClick={onLimpiarFiltros} className="bg-slate-700 text-white px-4 py-2 rounded hover:bg-slate-800 transition">
          Limpiar filtros
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block mb-1 font-medium text-slate-700">Buscar por nombre</label>
          <input
            type="text"
            value={filtros.busqueda}
            onChange={(e) => setFiltros((prev) => ({ ...prev, busqueda: e.target.value }))}
            className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Ingrese un nombre"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-slate-700">Filtrar por modalidad</label>
          <select
            value={filtros.modalidad}
            onChange={(e) => setFiltros((prev) => ({ ...prev, modalidad: e.target.value }))}
            className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Todas</option>
            {MODALIDADES.map((modalidad) => (
              <option key={modalidad} value={modalidad}>{modalidad}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium text-slate-700">Filtrar por nivel</label>
          <select
            value={filtros.nivel}
            onChange={(e) => setFiltros((prev) => ({ ...prev, nivel: e.target.value }))}
            className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Todos</option>
            {NIVELES.map((nivel) => (
              <option key={nivel} value={nivel}>{nivel}</option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}

export default Filtros;
