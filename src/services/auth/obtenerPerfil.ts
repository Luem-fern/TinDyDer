
import { supabase } from "../../supabaseClient";
import type { Rol } from "../../tipos/usuario/Rol";
import type { Usuario } from "../../tipos/usuario/Usuario";

const MENSAJE_PERFIL_NO_ENCONTRADO = "No encontramos el perfil de esta cuenta.";

export async function obtenerPerfil(idAuth: string, email: string): Promise<Usuario> {
  const { data, error } = await supabase
    .from("perfiles")
    .select("id, nombre, rol, es_admin")
    .eq("id", idAuth)
    .single();

  if (error || !data) {
    throw new Error(MENSAJE_PERFIL_NO_ENCONTRADO);
  }

  return {
    id: data.id,
    nombre: data.nombre,
    email,
    rol: data.rol as Rol,
    esAdmin: data.es_admin ?? false,
  };
}