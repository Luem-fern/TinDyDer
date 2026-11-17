
import { supabase } from "../supabaseClient";
import { BUCKET_FOTOS_MESAS } from "../constants/mesa";

// Devuelve la URL pública de la foto, o null si no se pudo subir.
export async function subirFotoMesa(idDm: string, archivo: File): Promise<string | null> {
  const rutaArchivo = `${idDm}/${Date.now()}-${crypto.randomUUID()}`;

  const { error: errorSubida } = await supabase.storage
    .from(BUCKET_FOTOS_MESAS)
    .upload(rutaArchivo, archivo, { contentType: archivo.type });

  if (errorSubida) return null;

  const { data: datosPublicos } = supabase.storage
    .from(BUCKET_FOTOS_MESAS)
    .getPublicUrl(rutaArchivo);

  return datosPublicos.publicUrl;
}