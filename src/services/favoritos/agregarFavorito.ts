
import { supabase } from "../../supabaseClient";
import { CODIGO_DUPLICADO, MENSAJE_CAMBIO, TABLA_FAVORITOS } from "./constantesFavoritos";

export async function agregarFavorito(idUsuario: string, juego: string): Promise<void> {
  const { error } = await supabase
    .from(TABLA_FAVORITOS)
    .insert({ usuario_id: idUsuario, tipo_juego: juego });
  if (error && error.code !== CODIGO_DUPLICADO) throw new Error(MENSAJE_CAMBIO);
}