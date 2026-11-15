
import { supabase } from "../../supabaseClient";
import { MENSAJE_CARGA_JUEGOS, TABLA_JUEGOS } from "./constantesJuegos";

export async function listarJuegos(): Promise<string[]> {
  const { data, error } = await supabase.from(TABLA_JUEGOS).select("nombre").order("nombre");

  if (error) {
    throw new Error(MENSAJE_CARGA_JUEGOS);
  }
  return (data ?? []).map((fila) => fila.nombre as string);
}