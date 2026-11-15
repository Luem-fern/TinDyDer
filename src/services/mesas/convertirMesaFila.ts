
import type { NuevaMesa } from "../../types/NuevaMesa";
import { MODALIDAD_PRESENCIAL, MODALIDAD_VIRTUAL } from "./constantesMesas";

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