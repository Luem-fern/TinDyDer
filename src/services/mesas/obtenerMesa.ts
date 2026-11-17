
import { supabase } from "../../supabaseClient";
import type { Mesa } from "../../tipos/mesa/Mesa";
import { convertirFilaAMesa } from "./convertirFilaAMesa";
import type { FilaMesa } from "../../types/FilaMesa";
import { MENSAJE_CARGA, TABLA_MESAS } from "./constantesMesas";
import { obtenerNombresDuenios } from "./obtenerNombresDuenios";

export async function obtenerMesa(idMesa: string): Promise<Mesa | undefined> {
  const { data, error } = await supabase
    .from(TABLA_MESAS)
    .select("*")
    .eq("id", idMesa)
    .maybeSingle();

  if (error) {
    throw new Error(MENSAJE_CARGA);
  }
  if (!data) {
    return undefined;
  }

  const fila = data as FilaMesa;
  const nombresDuenios = await obtenerNombresDuenios([fila.dm_id]);
  return convertirFilaAMesa(fila, nombresDuenios);
}