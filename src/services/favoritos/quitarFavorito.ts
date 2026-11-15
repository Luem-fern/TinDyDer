
import { supabase } from "../../supabaseClient";
import { MENSAJE_CAMBIO, TABLA_FAVORITOS } from "./constantesFavoritos";

export async function quitarFavorito(idUsuario: string, juego: string): Promise<void> {
  const { error } = await supabase
    .from(TABLA_FAVORITOS)
    .delete()
    .eq("usuario_id", idUsuario)
    .eq("tipo_juego", juego);
  if (error) throw new Error(MENSAJE_CAMBIO);
}