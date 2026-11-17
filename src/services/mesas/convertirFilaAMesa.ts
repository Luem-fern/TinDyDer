
import type { FilaMesa } from "../../types/FilaMesa";
import type { Mesa } from "../../tipos/mesa/Mesa";
import { MODALIDAD_VIRTUAL, NOMBRE_DM_DESCONOCIDO } from "./constantesMesas";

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