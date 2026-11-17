
import { supabase } from "../../supabaseClient";
import type { Mesa } from "../../tipos/mesa/Mesa";
import type { NuevaMesa } from "../../types/NuevaMesa";
import type { Usuario } from "../../tipos/usuario/Usuario";
import { convertirFilaAMesa } from "./convertirFilaAMesa";
import type { FilaMesa } from "../../types/FilaMesa";
import { MENSAJE_ACTUALIZACION, TABLA_MESAS } from "./constantesMesas";
import { convertirMesaAFila } from "./convertirMesaFila";

export async function actualizarMesa(
  idMesa: string,
  cambios: NuevaMesa,
  duenio: Usuario
): Promise<Mesa> {
  const { data, error } = await supabase
    .from(TABLA_MESAS)
    .update(convertirMesaAFila(cambios))
    .eq("id", idMesa)
    .eq("dm_id", duenio.id)
    .select("*")
    .single();

  if (error || !data) {
    throw new Error(MENSAJE_ACTUALIZACION);
  }

  const nombres = new Map<string, string>([[duenio.id, duenio.nombre]]);
  return convertirFilaAMesa(data as FilaMesa, nombres);
}