
import { supabase } from "../../supabaseClient";
import { MENSAJE_NOMBRES, TABLA_PERFILES } from "./constantesMesas";

// Los nombres de los DM viven en perfiles, así que se buscan aparte.
export async function obtenerNombresDuenios(idsDuenios: string[]): Promise<Map<string, string>> {
  const idsUnicos = [...new Set(idsDuenios)];
  if (idsUnicos.length === 0) {
    return new Map<string, string>();
  }

  const { data, error } = await supabase
    .from(TABLA_PERFILES)
    .select("id, nombre")
    .in("id", idsUnicos);

  if (error) {
    throw new Error(MENSAJE_NOMBRES);
  }

  const perfiles = (data ?? []) as { id: string; nombre: string }[];
  return new Map<string, string>(perfiles.map((perfil) => [perfil.id, perfil.nombre]));
}