/* para cambiar límite:
cambiar MEGAS_MAXIMAS_LIBRO
(también cambiarlo en supabase/functions/libros-r2/index.ts)
*/
import { BYTES_POR_MEGABYTE } from "./comunes";

export const MEGAS_MAXIMAS_LIBRO = 100;
export const TAMANO_MAXIMO_LIBRO_BYTES = MEGAS_MAXIMAS_LIBRO * BYTES_POR_MEGABYTE;
export const TIPO_MIME_LIBRO = "application/pdf";