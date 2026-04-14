export type Modalidad = "Presencial" | "Virtual" | "Híbrido";
export type Nivel = "Principiante" | "Intermedio" | "Avanzado";

export class Participante {
  id: number;
  nombre: string;
  email: string;
  edad: number;
  pais: string;
  modalidad: Modalidad;
  tecnologias: string[];
  nivel: Nivel;
  aceptaTerminos: boolean;

  constructor(
    id: number,
    nombre: string,
    email: string,
    edad: number,
    pais: string,
    modalidad: Modalidad,
    tecnologias: string[],
    nivel: Nivel,
    aceptaTerminos: boolean
  ) {
    this.id = id;
    this.nombre = nombre;
    this.email = email;
    this.edad = edad;
    this.pais = pais;
    this.modalidad = modalidad;
    this.tecnologias = tecnologias;
    this.nivel = nivel;
    this.aceptaTerminos = aceptaTerminos;
  }
}

export interface FormData {
  nombre: string;
  email: string;
  edad: string;
  pais: string;
  modalidad: Modalidad;
  tecnologias: string[];
  nivel: Nivel;
  aceptaTerminos: boolean;
}

export interface FiltrosState {
  busqueda: string;
  modalidad: string;
  nivel: string;
}

export const PAISES = ["Argentina", "Chile", "Uruguay", "México", "España"];
export const TECNOLOGIAS = ["React", "Angular", "Vue", "Node", "Python", "Java"];
export const MODALIDADES: Modalidad[] = ["Presencial", "Virtual", "Híbrido"];
export const NIVELES: Nivel[] = ["Principiante", "Intermedio", "Avanzado"];

export const formularioInicial: FormData = {
  nombre: "",
  email: "",
  edad: "",
  pais: "Argentina",
  modalidad: "Presencial",
  tecnologias: [],
  nivel: "Principiante",
  aceptaTerminos: false,
};

export const filtrosIniciales: FiltrosState = {
  busqueda: "",
  modalidad: "",
  nivel: "",
};

export const participantesBase = [
  new Participante(1, "Juan Perez", "juan@mail.com", 25, "Argentina", "Presencial", ["React", "Node"], "Intermedio", true),
  new Participante(2, "Ana López", "ana@mail.com", 29, "Chile", "Virtual", ["Python", "Java"], "Avanzado", true),
  new Participante(3, "Lucía Gómez", "lucia@mail.com", 22, "Uruguay", "Híbrido", ["Vue", "Node"], "Principiante", true),
  new Participante(4, "Carlos Ruiz", "carlos@mail.com", 31, "España", "Presencial", ["Angular", "Java"], "Avanzado", true)
];
