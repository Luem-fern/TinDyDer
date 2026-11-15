
import { supabase } from "../../supabaseClient";

export async function cerrarSesion(): Promise<void> {
  await supabase.auth.signOut({ scope: "local" });
}