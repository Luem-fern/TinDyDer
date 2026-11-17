
import { supabase } from "../../supabaseClient";
import { Perfil } from "../../tipos/Perfil";
import { CODIGO_ERROR_DUPLICADO_POSTGRES, NOMBRE_BUCKET_AVATARES } from "../../constants/perfil";

export async function obtenerPerfil(idUsuario: string): Promise<Perfil> {
  const { data, error } = await supabase
    .from("perfiles")
    .select("id, nombre, rol, avatar_url, marco_id")
    .eq("id", idUsuario)
    .single();

  if (error) throw new Error("No pudimos cargar tu perfil. Probá de nuevo.");
  return data as Perfil;
}

export async function subirArchivoAvatar(idUsuario: string, imagen: Blob): Promise<string> {
  const rutaArchivo = `${idUsuario}/avatar-${Date.now()}.jpg`;

  const { error } = await supabase.storage
    .from(NOMBRE_BUCKET_AVATARES)
    .upload(rutaArchivo, imagen, { contentType: "image/jpeg" });

  if (error) throw new Error("No se pudo subir la foto. Probá con otra.");

  const { data } = supabase.storage
    .from(NOMBRE_BUCKET_AVATARES)
    .getPublicUrl(rutaArchivo);

  return data.publicUrl;
}

export async function guardarAvatarUrl(idUsuario: string, urlNueva: string): Promise<void> {
  const { error } = await supabase
    .from("perfiles")
    .update({ avatar_url: urlNueva })
    .eq("id", idUsuario);

  if (error) {
    console.error("Error al guardar avatar_url:", error);
    throw new Error("La foto se subió, pero no pudimos guardarla en tu perfil.");
  }
}

export async function guardarNombre(idUsuario: string, nuevoNombre: string): Promise<void> {
  const { error } = await supabase
    .from("perfiles")
    .update({ nombre: nuevoNombre })
    .eq("id", idUsuario);

  if (error) {
    if (error.code === CODIGO_ERROR_DUPLICADO_POSTGRES) {
      throw new Error("Ese nombre ya lo usa otra persona. Elegí otro.");
    }
    throw new Error("No pudimos guardar el nombre.");
  }
}