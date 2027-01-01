import { supabase } from "../../supabaseClient";
import type { Libro } from "../tipo/Libro";
import type { NuevoLibro } from "../tipo/NuevoLibro";
import { MEGAS_MAXIMAS_LIBRO, NOMBRE_BUCKET_LIBROS, SEGUNDOS_URL_LECTURA, TAMANO_MAXIMO_LIBRO_BYTES, TIPO_MIME_LIBRO,} from "../../constants/limitesLitro";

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

export async function listarLibros(): Promise<Libro[]> {
  const { data, error } = await supabase
    .from("libros")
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

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Tenés que iniciar sesión.");

  const rutaArchivo = `${user.id}/${crypto.randomUUID()}.pdf`;

  const { error: errorSubida } = await supabase.storage
    .from(NOMBRE_BUCKET_LIBROS)
    .upload(rutaArchivo, archivo, { contentType: TIPO_MIME_LIBRO });
  if (errorSubida) throw errorSubida;

  const { data, error } = await supabase
    .from("libros")
    .insert({ dm_id: user.id, tipo_juego: tipoJuego, titulo, ruta_archivo: rutaArchivo })
    .select()
    .single();

  if (error) {
    // Evita dejar un PDF huérfano si falla el registro
    await supabase.storage.from(NOMBRE_BUCKET_LIBROS).remove([rutaArchivo]);
    throw error;
  }
  return mapearLibro(data);
}

// Admin: cambia la categoría (tipo de juego) de un libro
export async function cambiarTipoJuegoLibro(libroId: string, nuevoTipoJuego: string): Promise<Libro> {
  const { data, error } = await supabase
    .from("libros")
    .update({ tipo_juego: nuevoTipoJuego })
    .eq("id", libroId)
    .select()
    .single();
  if (error) throw error;
  return mapearLibro(data);
}

// Dueño o admin: borra la fila y después el archivo
export async function borrarLibro(libro: Libro): Promise<void> {
  const { error } = await supabase.from("libros").delete().eq("id", libro.id);
  if (error) throw error;

  const { error: errorArchivo } = await supabase.storage
    .from(NOMBRE_BUCKET_LIBROS)
    .remove([libro.rutaArchivo]);
  if (errorArchivo) throw errorArchivo;
}

export async function obtenerUrlLectura(libro: Libro): Promise<string> {
  const { data, error } = await supabase.storage
    .from(NOMBRE_BUCKET_LIBROS)
    .createSignedUrl(libro.rutaArchivo, SEGUNDOS_URL_LECTURA);
  if (error) throw error;
  return data.signedUrl;
}
