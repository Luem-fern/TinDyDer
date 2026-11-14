import { supabase } from "../supabaseClient";
import type { Mesa } from "../types/Mesa";
import type { NuevaMesa } from "../types/NuevaMesa";
import type { Usuario } from "../types/Usuario";

const TABLA_MESAS = "mesas";
const TABLA_PERFILES = "perfiles";
const ROL_DM = "DM";
const MODALIDAD_VIRTUAL = "Virtual";
const MODALIDAD_PRESENCIAL = "Presencial";
const MENSAJE_SOLO_DM = "Solo los DM pueden crear mesas.";
const MENSAJE_CARGA = "No pudimos cargar las mesas.";
const MENSAJE_CREACION = "No pudimos crear la mesa.";
const MENSAJE_ACTUALIZACION = "No pudimos guardar los cambios de la mesa.";
const MENSAJE_BORRADO = "No pudimos borrar la mesa.";
const MENSAJE_NOMBRES = "No pudimos cargar los nombres de los DM.";
const NOMBRE_DM_DESCONOCIDO = "DM";

// Forma en que la tabla mesas guarda los datos.
interface FilaMesa {
  id: string;
  dm_id: string;
  tipo_juego: string;
  max_jugadores: number;
  lugar: string;
  fecha_hora: string;
  modalidad: string;
  descripcion: string | null;
  foto_url: string | null;
}

// Convierte una fila de la base al tipo Mesa de la app.
function convertirFilaAMesa(fila: FilaMesa, nombresDuenios: Map<string, string>): Mesa {
  return {
    id: fila.id,
    tipoJuego: fila.tipo_juego,
    maximoJugadores: fila.max_jugadores,
    lugar: fila.lugar,
    fechaHora: fila.fecha_hora,
    esVirtual: fila.modalidad === MODALIDAD_VIRTUAL,
    descripcion: fila.descripcion ?? "",
    fotoUrl: fila.foto_url ?? undefined,
    idDuenio: fila.dm_id,
    nombreDuenio: nombresDuenios.get(fila.dm_id) ?? NOMBRE_DM_DESCONOCIDO,
  };
}

// Convierte los datos de la app a las columnas de la tabla mesas.
function convertirMesaAFila(datos: NuevaMesa) {
  return {
    tipo_juego: datos.tipoJuego,
    max_jugadores: datos.maximoJugadores,
    lugar: datos.lugar,
    fecha_hora: new Date(datos.fechaHora).toISOString(),
    modalidad: datos.esVirtual ? MODALIDAD_VIRTUAL : MODALIDAD_PRESENCIAL,
    descripcion: datos.descripcion,
    foto_url: datos.fotoUrl ?? null,
  };
}

// Los nombres de los DM viven en perfiles, así que se buscan aparte.
async function obtenerNombresDuenios(idsDuenios: string[]): Promise<Map<string, string>> {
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

export async function listarMesas(): Promise<Mesa[]> {
  const { data, error } = await supabase
    .from(TABLA_MESAS)
    .select("*")
    .order("fecha_hora", { ascending: true });

  if (error) {
    throw new Error(MENSAJE_CARGA);
  }

  const filas = (data ?? []) as FilaMesa[];
  const nombresDuenios = await obtenerNombresDuenios(filas.map((fila) => fila.dm_id));
  return filas.map((fila) => convertirFilaAMesa(fila, nombresDuenios));
}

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