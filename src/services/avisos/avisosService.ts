
import { supabase } from "../../supabaseClient";
import { LIMITE_AVISOS, MENSAJE_ERROR_AVISOS, TABLA_AVISOS } from "../../constants/avisos";
import type { Aviso } from "../../tipos/avisos/Aviso";

export async function contarNoLeidos(idUsuario: string): Promise<number> {
  const { count, error } = await supabase
    .from(TABLA_AVISOS)
    .select("id", { count: "exact", head: true })
    .eq("usuario_id", idUsuario)
    .eq("leido", false);

  if (error) throw new Error(MENSAJE_ERROR_AVISOS);
  return count ?? 0;
}

export async function listarAvisos(idUsuario: string): Promise<Aviso[]> {
  const { data, error } = await supabase
    .from(TABLA_AVISOS)
    .select("id, usuario_id, tipo, mesa_id, tipo_juego, fecha_hora, leido, created_at")
    .eq("usuario_id", idUsuario)
    .order("created_at", { ascending: false })
    .limit(LIMITE_AVISOS);

  if (error) throw new Error(MENSAJE_ERROR_AVISOS);
  return (data ?? []) as Aviso[];
}

export async function marcarComoLeidos(idUsuario: string): Promise<void> {
  const { error } = await supabase
    .from(TABLA_AVISOS)
    .update({ leido: true })
    .eq("usuario_id", idUsuario)
    .eq("leido", false);

  if (error) throw new Error(MENSAJE_ERROR_AVISOS);
}