
import { supabase } from "../../supabaseClient";
import type { Mesa } from "../../tipos/mesa/Mesa";
import { convertirFilaAMesa } from "./convertirFilaAMesa";
import type { FilaMesa } from "../../types/FilaMesa";
import { MENSAJE_CARGA, TABLA_MESAS } from "./constantesMesas";
import { obtenerNombresDuenios } from "./obtenerNombresDuenios";

export async function listarMesas(): Promise<Mesa[]> {
  const { data, error } = await supabase
    .from(TABLA_MESAS)
    .select("*")
    .order("fecha_hora", { ascending: true });

  if (error) {
    throw new Error(MENSAJE_CARGA);
  }

  const filas = (data ?? []) as FilaMesa[];
  const nombresDuenios = await obtenerNombresDuenios(filas.map((fila) => fila.dm_id));
  return filas.map((fila) => convertirFilaAMesa(fila, nombresDuenios));
}