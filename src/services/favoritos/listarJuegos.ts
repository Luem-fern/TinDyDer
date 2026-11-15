
import { supabase } from "../../supabaseClient";
import { MENSAJE_CARGA, TABLA_JUEGOS } from "./constantesFavoritos";

export async function listarJuegos(): Promise<string[]> {
  const { data, error } = await supabase.from(TABLA_JUEGOS).select("nombre").order("nombre");
  if (error) throw new Error(MENSAJE_CARGA);
  return (data ?? []).map((fila) => fila.nombre as string);
}
