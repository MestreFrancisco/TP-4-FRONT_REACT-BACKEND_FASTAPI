import { Nivel, Participante } from "../models/Participante";

interface ParticipanteCardProps {
  participante: Participante;
  onEliminar: (id: number) => void;
}

function obtenerClaseTarjeta(nivel: Nivel) {
  switch (nivel) {
    case "Principiante":
      return "bg-green-50 border-green-400 border-l-4  hover:shadow-[0_0_12px_rgba(74,222,128,0.6)] hover:bg-green-100";
    case "Intermedio":
      return "bg-yellow-50 border-yellow-400 border-l-4 hover:shadow-[0_0_12px_rgba(250,204,21,0.6)] hover:bg-yellow-100";
    case "Avanzado":
      return "bg-red-50 border-red-400 border-l-4 hover:shadow-xl hover:shadow-[0_0_12px_rgba(248,113,113,0.6)] hover:bg-red-100";
    default:
      return "bg-white border-slate-200 border-l-4 hover:shadow-xl";
  }
}

//TP4 NUEVA FUNCION PARA DIVIDER
function obtenerClaseHR(nivel: Nivel) {
  switch (nivel) {
    case "Principiante":
      return "border-green-300 ";
    case "Intermedio":
      return "border-yellow-300 ";
    case "Avanzado":
      return "border-red-300 ";
    default:
      return "border-slate-300 ";
  }
}
//TP4 FIN FUNCION DIVIDER
//--------------------------------------------
//TP4 NUEVA FUNCION PARA TECNOLOGIAS
// Estaria bueno tener las tecnologias con un color mas bonito
//TP4 FIN FUNCION DIVIDER
//--------------------------------------------


function ParticipanteCard({ participante, onEliminar }: ParticipanteCardProps) {
  return (
    <article className={`shadow rounded p-4 hover:shadow-lg transition border ${obtenerClaseTarjeta(participante.nivel)}`}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-xl font-bold text-slate-800">{participante.nombre}</h3>
        
        <button onClick={() => onEliminar(participante.id)} className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition">
          Eliminar
        </button>
      </div>

      <hr
      className={`border-t-1 my-2 ${obtenerClaseHR(participante.nivel)}`}/>

      <p className="text-slate-700 mb-1"><strong>Email:</strong> {participante.email}</p>
      <p className="text-slate-700 mb-1"><strong>Edad:</strong> {participante.edad}</p>
      <p className="text-slate-700 mb-1"><strong>País:</strong> {participante.pais}</p>
      <p className="text-slate-700 mb-1"><strong>Modalidad:</strong> {participante.modalidad}</p>
      <p className="text-slate-700 mb-2"><strong>Nivel:</strong> {participante.nivel}</p>

      <div>
        <p className="font-semibold text-slate-700 mb-1">Tecnologías:</p>
        <div className="flex flex-wrap gap-2">
          {participante.tecnologias.map((tecnologia) => (
            <span key={tecnologia} className="bg-white/70 text-slate-700 font-bold px-2 py-1 rounded text-sm border border-slate-200">
              {tecnologia}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ParticipanteCard;
