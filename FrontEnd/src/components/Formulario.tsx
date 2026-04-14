import { FormData, MODALIDADES, NIVELES, PAISES, TECNOLOGIAS } from "../models/Participante";

interface FormularioProps {
  formData: FormData;
  onInputChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onTecnologiaChange: (tecnologia: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

function Formulario({ formData, onInputChange, onTecnologiaChange, onSubmit }: FormularioProps) {
  return (
    <section className="bg-white shadow rounded-xl p-6 mb-8">
      <h2 className="text-2xl font-semibold mb-4 text-slate-700">Formulario de inscripción</h2>

      <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 font-medium text-slate-700">Nombre</label>
          <input type="text" name="nombre" value={formData.nombre} onChange={onInputChange} required className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Ingrese el nombre" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-slate-700">Email</label>
          <input type="email" name="email" value={formData.email} onChange={onInputChange} required className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="correo@ejemplo.com" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-slate-700">Edad</label>
          <input type="number" name="edad" value={formData.edad} onChange={onInputChange} required min="1" className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Edad" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-slate-700">País</label>
          <select name="pais" value={formData.pais} onChange={onInputChange} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400">
            {PAISES.map((pais) => (
              <option key={pais} value={pais}>{pais}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <p className="block mb-2 font-medium text-slate-700">Modalidad de asistencia</p>
          <div className="flex flex-wrap gap-4">
            {MODALIDADES.map((modalidad) => (
              <label key={modalidad} className="flex items-center gap-2">
                <input type="radio" name="modalidad" value={modalidad} checked={formData.modalidad === modalidad} onChange={onInputChange} />
                <span>{modalidad}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <p className="block mb-2 font-medium text-slate-700">Tecnologías conocidas</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {TECNOLOGIAS.map((tecnologia) => (
              <label key={tecnologia} className="flex items-center gap-2">
                <input type="checkbox" checked={formData.tecnologias.includes(tecnologia)} onChange={() => onTecnologiaChange(tecnologia)} />
                <span>{tecnologia}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block mb-1 font-medium text-slate-700">Nivel de experiencia</label>
          <select name="nivel" value={formData.nivel} onChange={onInputChange} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400">
            {NIVELES.map((nivel) => (
              <option key={nivel} value={nivel}>{nivel}</option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <label className="flex items-center gap-2 font-medium text-slate-700">
            <input type="checkbox" name="aceptaTerminos" checked={formData.aceptaTerminos} onChange={onInputChange} />
            <span>Acepto los términos y condiciones del evento</span>
          </label>
        </div>

        <div className="md:col-span-2">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-full md:w-auto">
            Registrar Participante
          </button>
        </div>
      </form>
    </section>
  );
}

export default Formulario;
