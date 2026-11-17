
import { MINIMO_JUGADORES_MESA, MAXIMO_JUGADORES_MESA, TIPOS_IMAGEN_PERMITIDOS, TAMANO_MAXIMO_FOTO_MEGABYTES, MENSAJE_CAMPOS_MESA_VACIOS, MENSAJE_DESCRIPCION_VACIA, MENSAJE_CUPO_INVALIDO,
         MENSAJE_FECHA_PASADA, MENSAJE_FOTO_TIPO_INVALIDO, MENSAJE_FOTO_MUY_PESADA} from "../constants/mesa";
import { BYTES_POR_MEGABYTE } from "../constants/comunes";
import { DatosMesa } from "../tipos/mesa/DatosMesa";

export function validarDatosMesa(datos: DatosMesa, fotoElegida: File | null): string | null {
  if (datos.tipoJuego === "" || datos.lugar === "" || datos.fechaHora === "") {
    return MENSAJE_CAMPOS_MESA_VACIOS;
  }
  if (datos.descripcion === "") {
    return MENSAJE_DESCRIPCION_VACIA;
  }
  if (datos.cupoJugadores < MINIMO_JUGADORES_MESA || datos.cupoJugadores > MAXIMO_JUGADORES_MESA) {
    return MENSAJE_CUPO_INVALIDO;
  }
  if (new Date(datos.fechaHora).getTime() <= Date.now()) {
    return MENSAJE_FECHA_PASADA;
  }
  if (fotoElegida !== null) {
    if (!TIPOS_IMAGEN_PERMITIDOS.includes(fotoElegida.type)) {
      return MENSAJE_FOTO_TIPO_INVALIDO;
    }
    if (fotoElegida.size > TAMANO_MAXIMO_FOTO_MEGABYTES * BYTES_POR_MEGABYTE) {
      return MENSAJE_FOTO_MUY_PESADA;
    }
  }
  return null;
}