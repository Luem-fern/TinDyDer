import { supabase } from "../../supabaseClient";
import type { Libro } from "../tipo/Libro";
import type { NuevoLibro } from "../tipo/NuevoLibro";
import { TAMANO_MAXIMO_LIBRO_BYTES, MEGAS_MAXIMAS_LIBRO, TIPO_MIME_LIBRO } from "../../constants/limitesLitro";

const NOMBRE_FUNCION_LIBROS = "libros-r2";
const TABLA_LIBROS = "libros";
const MENSAJE_ERROR_SERVIDOR_LIBRO = "Algo salió mal con el libro. Probá de nuevo.";
const MENSAJE_ERROR_SUBIDA_LIBRO = "No pudimos subir el PDF. Probá de nuevo.";

function mapearLibro(fila: any): Libro {
  return {
    id: fila.id,
    dmId: fila.dm_id,
    tipoJuego: fila.tipo_juego,
    titulo: fila.titulo,
    rutaArchivo: fila.ruta_archivo,
    creadoAt: fila.creado_at,
  };
}

async function llamarFuncionLibros<T>(cuerpo: Record<string, unknown>): Promise<T> {
  const { data, error } = await supabase.functions.invoke<T>(NOMBRE_FUNCION_LIBROS, { body: cuerpo });
  if (error) {
    console.error("Error al llamar a libros-r2:", error);
    const contexto = error.context as unknown as { json?: () => Promise<{ error?: string }> } | undefined;
    const detalle = typeof contexto?.json === "function" ? await contexto.json().catch(() => null) : null;
    throw new Error(detalle?.error ?? MENSAJE_ERROR_SERVIDOR_LIBRO);
  }
  return data as T;
}

export async function listarLibros(): Promise<Libro[]> {
  const { data, error } = await supabase
    .from(TABLA_LIBROS)
    .select("*")
    .order("tipo_juego", { ascending: true })
    .order("creado_at", { ascending: false });
  if (error) throw error;
  return data.map(mapearLibro);
}

export async function subirLibro(nuevoLibro: NuevoLibro): Promise<Libro> {
  const { archivo, tipoJuego, titulo } = nuevoLibro;

  if (archivo.type !== TIPO_MIME_LIBRO) {
    throw new Error("El archivo tiene que ser un PDF.");
  }
  if (archivo.size > TAMANO_MAXIMO_LIBRO_BYTES) {
    throw new Error(`El PDF supera los ${MEGAS_MAXIMAS_LIBRO} MB.`);
  }

  const { libroId, urlSubida } = await llamarFuncionLibros<{ libroId: string; urlSubida: string }>({
    accion: "subir",
    tipoJuego,
    titulo,
    tipoMime: archivo.type,
    tamanoBytes: archivo.size,
  });

  const respuestaSubida = await fetch(urlSubida, {
    method: "PUT",
    body: archivo,
    headers: { "Content-Type": TIPO_MIME_LIBRO },
  });

  if (!respuestaSubida.ok) {
    // Si la subida falla, borramos la fila para no dejar un libro sin archivo
    await llamarFuncionLibros({ accion: "borrar", libroId }).catch(() => undefined);
    throw new Error(MENSAJE_ERROR_SUBIDA_LIBRO);
  }

  const { data, error } = await supabase.from(TABLA_LIBROS).select("*").eq("id", libroId).single();
  if (error) throw error;
  return mapearLibro(data);
}

export async function obtenerUrlLectura(libro: Libro): Promise<string> {
  const { url } = await llamarFuncionLibros<{ url: string }>({ accion: "leer", libroId: libro.id });
  return url;
}

export async function borrarLibro(libro: Libro): Promise<void> {
  await llamarFuncionLibros({ accion: "borrar", libroId: libro.id });
}

// El admin cambia la categoría directo en la base; RLS controla el permiso
export async function cambiarTipoJuegoLibro(libroId: string, nuevoTipoJuego: string): Promise<Libro> {
  const { data, error } = await supabase
    .from(TABLA_LIBROS)
    .update({ tipo_juego: nuevoTipoJuego })
    .eq("id", libroId)
    .select()
    .single();
  if (error) throw error;
  return mapearLibro(data);
}