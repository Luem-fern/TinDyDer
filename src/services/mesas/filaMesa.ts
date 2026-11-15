
import type { Mesa } from "../../types/Mesa";
import type { NuevaMesa } from "../../types/NuevaMesa";
import { MODALIDAD_PRESENCIAL, MODALIDAD_VIRTUAL, NOMBRE_DM_DESCONOCIDO } from "./constantesMesas";

// Forma en que la tabla mesas guarda los datos.
export interface FilaMesa {
  id: string;
  dm_id: string;
  tipo_juego: string;
  max_jugadores: number;
  lugar: string;
  fecha_hora: string;
  modalidad: string;
  descripcion: string | null;
  foto_url: string | null;
}

// Convierte una fila de la base al tipo Mesa de la app.
export function convertirFilaAMesa(fila: FilaMesa, nombresDuenios: Map<string, string>): Mesa {
  return {
    id: fila.id,
    tipoJuego: fila.tipo_juego,
    maximoJugadores: fila.max_jugadores,
    lugar: fila.lugar,
    fechaHora: fila.fecha_hora,
    esVirtual: fila.modalidad === MODALIDAD_VIRTUAL,
    descripcion: fila.descripcion ?? "",
    fotoUrl: fila.foto_url ?? undefined,
    idDuenio: fila.dm_id,
    nombreDuenio: nombresDuenios.get(fila.dm_id) ?? NOMBRE_DM_DESCONOCIDO,
  };
}

// Convierte los datos de la app a las columnas de la tabla mesas.
export function convertirMesaAFila(datos: NuevaMesa) {
  return {
    tipo_juego: datos.tipoJuego,
    max_jugadores: datos.maximoJugadores,
    lugar: datos.lugar,
    fecha_hora: new Date(datos.fechaHora).toISOString(),
    modalidad: datos.esVirtual ? MODALIDAD_VIRTUAL : MODALIDAD_PRESENCIAL,
    descripcion: datos.descripcion,
    foto_url: datos.fotoUrl ?? null,
  };
}