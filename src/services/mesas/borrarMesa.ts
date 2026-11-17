
import { supabase } from "../../supabaseClient";

const SIN_FILAS_AFECTADAS = 0;

export async function borrarMesa(mesaId: string): Promise<void> {
  const { data, error } = await supabase
    .from("mesas")
    .delete()
    .eq("id", mesaId)
    .select();
  if (error) throw error;
  if (data.length === SIN_FILAS_AFECTADAS) {
    throw new Error("No tenés permiso para borrar esta mesa.");
  }
}