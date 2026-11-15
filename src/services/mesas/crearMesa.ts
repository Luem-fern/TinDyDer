
import { supabase } from "../../supabaseClient";
import type { Mesa } from "../../types/Mesa";
import type { NuevaMesa } from "../../types/NuevaMesa";
import type { Usuario } from "../../types/Usuario";
import { convertirFilaAMesa } from "./convertirFilaAMesa";
import type { FilaMesa } from "../../types/FilaMesa";
import { MENSAJE_CREACION, MENSAJE_SOLO_DM, ROL_DM, TABLA_MESAS } from "./constantesMesas";
import { convertirMesaAFila } from "./convertirMesaFila";

export async function crearMesa(nuevaMesa: NuevaMesa, duenio: Usuario): Promise<Mesa> {
  if (duenio.rol !== ROL_DM) {
    throw new Error(MENSAJE_SOLO_DM);
  }

  const { data, error } = await supabase
    .from(TABLA_MESAS)
    .insert({ ...convertirMesaAFila(nuevaMesa), dm_id: duenio.id })
    .select("*")
    .single();

  if (error || !data) {
    throw new Error(MENSAJE_CREACION);
  }

  const nombres = new Map<string, string>([[duenio.id, duenio.nombre]]);
  return convertirFilaAMesa(data as FilaMesa, nombres);
}