import { supabase } from "../../supabaseClient";
import { FUNCION_CREAR_JUEGO, MENSAJE_CREAR_JUEGO } from "./constantesJuegos";

// Devuelve el nombre con el que quedó guardado el juego.
// Si ya existía uno igual sin importar mayúsculas, devuelve ese.
export async function crearJuego(nombre: string): Promise<string> {
  const { data, error } = await supabase.rpc(FUNCION_CREAR_JUEGO, { nombre_nuevo: nombre });

  if (error || !data) {
    throw new Error(error?.message ?? MENSAJE_CREAR_JUEGO);
  }
  return data as string;
}