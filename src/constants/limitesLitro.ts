
/* para cambiar límite: 
cambiar MEGAS_MAXIMAS_LIBRO 
agregar una migración con update storage.buckets set file_size_limit = ... where id = 'libros-pdf'
*/
import { BYTES_POR_MEGABYTE } from "./comunes";

export const MEGAS_MAXIMAS_LIBRO = 20;
export const TAMANO_MAXIMO_LIBRO_BYTES = MEGAS_MAXIMAS_LIBRO * BYTES_POR_MEGABYTE;
export const TIPO_MIME_LIBRO = "application/pdf";
export const NOMBRE_BUCKET_LIBROS = "libros-pdf";
export const SEGUNDOS_URL_LECTURA = 300;
