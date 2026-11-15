
const LOCALE_FECHA = "es-AR";
const ZONA_HORARIA = "America/Argentina/Buenos_Aires";

// Convierte una fecha ISO de la base en un texto legible para Argentina.
export function formatearFechaHora(fechaHoraIso: string): string {
  const fecha = new Date(fechaHoraIso);
  return fecha.toLocaleString(LOCALE_FECHA, {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: ZONA_HORARIA,
  });
}