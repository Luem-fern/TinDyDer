
import { supabase } from "../supabaseClient";

const TABLA_JUEGOS = "juegos";
const TABLA_FAVORITOS = "favoritos";
const CODIGO_DUPLICADO = "23505";
const MENSAJE_CARGA = "No pudimos cargar los juegos.";
const MENSAJE_CAMBIO = "No pudimos guardar tu favorito. Probá de nuevo.";

export async function listarJuegos(): Promise<string[]> {
  const { data, error } = await supabase.from(TABLA_JUEGOS).select("nombre").order("nombre");
  if (error) throw new Error(MENSAJE_CARGA);
  return (data ?? []).map((fila) => fila.nombre as string);
}

export async function listarFavoritos(idUsuario: string): Promise<string[]> {
  const { data, error } = await supabase
    .from(TABLA_FAVORITOS)
    .select("tipo_juego")
    .eq("usuario_id", idUsuario);
  if (error) throw new Error(MENSAJE_CARGA);
  return (data ?? []).map((fila) => fila.tipo_juego as string);
}

export async function agregarFavorito(idUsuario: string, juego: string): Promise<void> {
  const { error } = await supabase
    .from(TABLA_FAVORITOS)
    .insert({ usuario_id: idUsuario, tipo_juego: juego });
  if (error && error.code !== CODIGO_DUPLICADO) throw new Error(MENSAJE_CAMBIO);
}

export async function quitarFavorito(idUsuario: string, juego: string): Promise<void> {
  const { error } = await supabase
    .from(TABLA_FAVORITOS)
    .delete()
    .eq("usuario_id", idUsuario)
    .eq("tipo_juego", juego);
  if (error) throw new Error(MENSAJE_CAMBIO);
}