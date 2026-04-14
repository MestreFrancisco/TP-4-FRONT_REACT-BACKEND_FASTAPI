import { useEffect, useMemo, useState } from "react";
import Filtros from "./components/Filtros";
import Formulario from "./components/Formulario";
import ParticipanteCard from "./components/ParticipanteCard";
import {
  FiltrosState,
  FormData,
  Participante,
  filtrosIniciales,
  formularioInicial,
  participantesBase,
} from "./models/Participante";

const STORAGE_KEY = "participantes";

function App() {
  const [participantes, setParticipantes] = useState<Participante[]>(() => {
    const datosGuardados = localStorage.getItem(STORAGE_KEY);
    if (datosGuardados) {
      try {
        return JSON.parse(datosGuardados) as Participante[];
      } catch {
        return participantesBase;
      }
    }
    return participantesBase;
  });

  const [formData, setFormData] = useState<FormData>(formularioInicial);
  const [filtros, setFiltros] = useState<FiltrosState>(filtrosIniciales);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(participantes));
  }, [participantes]);

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = event.target;

    if (type === "checkbox" && name === "aceptaTerminos") {
      const checked = (event.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, aceptaTerminos: checked }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTecnologiaChange = (tecnologia: string) => {
    setFormData((prev) => {
      const yaExiste = prev.tecnologias.includes(tecnologia);
      return {
        ...prev,
        tecnologias: yaExiste
          ? prev.tecnologias.filter((tech) => tech !== tecnologia)
          : [...prev.tecnologias, tecnologia],
      };
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (formData.tecnologias.length === 0) {
      alert("Debes seleccionar al menos una tecnología.");
      return;
    }

    if (!formData.aceptaTerminos) {
      alert("Debes aceptar los términos y condiciones.");
      return;
    }

    const nuevoParticipante = new Participante(
      Date.now(),
      formData.nombre.trim(),
      formData.email.trim(),
      Number(formData.edad),
      formData.pais,
      formData.modalidad,
      formData.tecnologias,
      formData.nivel,
      formData.aceptaTerminos
    );

    setParticipantes((prev) => [nuevoParticipante, ...prev]);
    setFormData(formularioInicial);
  };

  const eliminarParticipante = (id: number) => {
    setParticipantes((prev) => prev.filter((participante) => participante.id !== id));
  };

  const limpiarFiltros = () => {
    setFiltros(filtrosIniciales);
  };

  const resetearDatos = () => {
    localStorage.removeItem(STORAGE_KEY);
    setParticipantes(participantesBase);
    setFiltros(filtrosIniciales);
  };

  const participantesFiltrados = useMemo(() => {
    return participantes.filter((participante) => {
      const coincideNombre = participante.nombre
        .toLowerCase()
        .includes(filtros.busqueda.toLowerCase());

      const coincideModalidad =
        filtros.modalidad === "" || participante.modalidad === filtros.modalidad;

      const coincideNivel =
        filtros.nivel === "" || participante.nivel === filtros.nivel;

      return coincideNombre && coincideModalidad && coincideNivel;
    });
  }, [participantes, filtros]);

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-center mb-6 text-slate-800">
          Registro de Participantes - Evento Tecnológico
        </h1>

        <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-lg font-semibold text-blue-800">
            Mostrando {participantesFiltrados.length} de {participantes.length} participantes
          </p>

          <button type="button" onClick={resetearDatos} className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition">
            Resetear datos
          </button>
        </div>

        <Formulario
          formData={formData}
          onInputChange={handleInputChange}
          onTecnologiaChange={handleTecnologiaChange}
          onSubmit={handleSubmit}
        />

        <Filtros filtros={filtros} setFiltros={setFiltros} onLimpiarFiltros={limpiarFiltros} />

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-slate-700">Lista de participantes</h2>

          {participantesFiltrados.length === 0 ? (
            <div className="bg-white shadow rounded-xl p-6 text-center text-slate-500">
              No hay participantes
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {participantesFiltrados.map((participante) => (
                <ParticipanteCard
                  key={participante.id}
                  participante={participante}
                  onEliminar={eliminarParticipante}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
