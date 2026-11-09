
import { MILISEGUNDOS_POR_MINUTO, LARGO_FECHA_INPUT } from "../constantes";

// Convierte la fecha guardada en la base al formato que usa el input datetime-local.
export function aFormatoInputFecha(fechaIso: string): string {
  const fecha = new Date(fechaIso);
  const fechaLocal = new Date(fecha.getTime() - fecha.getTimezoneOffset() * MILISEGUNDOS_POR_MINUTO);
  return fechaLocal.toISOString().slice(0, LARGO_FECHA_INPUT);
}