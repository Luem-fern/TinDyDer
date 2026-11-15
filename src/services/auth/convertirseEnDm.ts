
import { supabase } from "../../supabaseClient";

const MENSAJE_ERROR_ROL = "No pudimos cambiar tu rol. Probá de nuevo.";

export async function convertirseEnDm(): Promise<void> {
  const { error } = await supabase.rpc("convertirse_en_dm");

  if (error) {
    throw new Error(MENSAJE_ERROR_ROL);
  }
}