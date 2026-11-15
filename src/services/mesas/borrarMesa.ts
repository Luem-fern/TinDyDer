
import { supabase } from "../../supabaseClient";
import type { Usuario } from "../../types/Usuario";
import { MENSAJE_BORRADO, TABLA_MESAS } from "./constantesMesas";

export async function borrarMesa(mesaId: string): Promise<void> {
  const { data, error } = await supabase
    .from("mesas")
    .delete()
    .eq("id", mesaId)
    .select();
  if (error) throw error;
  if (data.length === 0) {
    throw new Error("No tenés permiso para borrar esta mesa.");
  }
}