
import { supabase } from "../../supabaseClient";
import type { Usuario } from "../../types/Usuario";
import { MENSAJE_BORRADO, TABLA_MESAS } from "./constantesMesas";

export async function borrarMesa(idMesa: string, duenio: Usuario): Promise<void> {
  const { error } = await supabase
    .from(TABLA_MESAS)
    .delete()
    .eq("id", idMesa)
    .eq("dm_id", duenio.id);

  if (error) {
    throw new Error(MENSAJE_BORRADO);
  }
}