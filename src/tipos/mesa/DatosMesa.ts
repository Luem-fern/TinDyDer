import type { Modalidad } from "./Modalidad";

export interface DatosMesa {
  tipoJuego: string;
  descripcion: string;
  cupoJugadores: number;
  lugar: string;
  fechaHora: string;
  modalidad: Modalidad;
}