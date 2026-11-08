
import type { Modalidad } from "./Modalidad";

export interface Mesa {
  id: string;
  dm_id: string;
  tipo_juego: string;
  descripcion: string;
  max_jugadores: number;
  lugar: string;
  fecha_hora: string;
  modalidad: Modalidad;
  foto_url: string | null;
}