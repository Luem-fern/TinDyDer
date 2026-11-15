
import { supabase } from "../../supabaseClient";
import { MENSAJE_CARGA, TABLA_FAVORITOS } from "./constantesFavoritos";

export async function listarFavoritos(idUsuario: string): Promise<string[]> {
  const { data, error } = await supabase
    .from(TABLA_FAVORITOS)
    .select("tipo_juego")
    .eq("usuario_id", idUsuario);
  if (error) throw new Error(MENSAJE_CARGA);
  return (data ?? []).map((fila) => fila.tipo_juego as string);
}