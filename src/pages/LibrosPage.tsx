
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SubirLibroForm } from "../components/SubirLibroForm";
import { useSesion } from "../context/useSesion";
import { ROL_DM } from "../constants/usuario";
import { MENSAJE_CARGANDO } from "../constants/comunes";
import {
  borrarLibro,
  cambiarTipoJuegoLibro,
  listarLibros,
  obtenerUrlLectura,
} from "../libro/service/libroService";
import type { Libro } from "../libro/tipo/Libro";
import {
  MENSAJE_CONFIRMAR_BORRAR_LIBRO,
  MENSAJE_ERROR_LIBRO,
  MENSAJE_PEDIR_NUEVO_JUEGO,
  TEXTO_BOTON_BORRAR_LIBRO,
  TEXTO_BOTON_CAMBIAR_CATEGORIA,
  TEXTO_BOTON_VER_LIBRO,
  TEXTO_SIN_LIBROS,
  TEXTO_TITULO_LIBROS,
} from "../constants/textosLibro";

export function LibrosPage() {
  const { usuario } = useSesion();
  const [libros, setLibros] = useState<Libro[]>([]);
  const [cargando, setCargando] = useState(true);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  const recargarLibros = useCallback(async () => {
    setCargando(true);
    try {
      setLibros(await listarLibros());
    } catch {
      setMensajeError(MENSAJE_ERROR_LIBRO);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    recargarLibros();
  }, [recargarLibros]);

  if (!usuario) return null;

  const esDM = usuario.rol === ROL_DM;

  const librosPorJuego = libros.reduce<Record<string, Libro[]>>((grupos, libro) => {
    const grupoActual = grupos[libro.tipoJuego] ?? [];
    return { ...grupos, [libro.tipoJuego]: [...grupoActual, libro] };
  }, {});

  async function manejarVer(libro: Libro) {
    try {
      const urlLectura = await obtenerUrlLectura(libro);
      window.open(urlLectura, "_blank");
    } catch {
      setMensajeError(MENSAJE_ERROR_LIBRO);
    }
  }

  async function manejarBorrar(libro: Libro) {
    if (!window.confirm(MENSAJE_CONFIRMAR_BORRAR_LIBRO)) return;
    try {
      await borrarLibro(libro);
      await recargarLibros();
    } catch {
      setMensajeError(MENSAJE_ERROR_LIBRO);
    }
  }

  async function manejarCambiarJuego(libro: Libro) {
    const nuevoJuego = window.prompt(MENSAJE_PEDIR_NUEVO_JUEGO, libro.tipoJuego);
    if (!nuevoJuego || nuevoJuego === libro.tipoJuego) return;
    try {
      await cambiarTipoJuegoLibro(libro.id, nuevoJuego);
      await recargarLibros();
    } catch {
      setMensajeError(MENSAJE_ERROR_LIBRO);
    }
  }

  return (
    <section className="pantalla">
      <header className="cabecera">
        <h1 className="titulo-principal">{TEXTO_TITULO_LIBROS}</h1>
        <Link to="/mesas" className="boton boton--secundario">
          Volver a mesas
        </Link>
      </header>

      {esDM && <SubirLibroForm alSubir={recargarLibros} />}

      {mensajeError && (
        <p className="mensaje-error" role="alert">
          {mensajeError}
        </p>
      )}

      {cargando ? (
        <p className="vacio">{MENSAJE_CARGANDO}</p>
      ) : libros.length === 0 ? (
        <p className="vacio">{TEXTO_SIN_LIBROS}</p>
      ) : (
        Object.entries(librosPorJuego).map(([juego, listaLibros]) => (
          <div key={juego}>
            <h2 className="subtitulo">{juego}</h2>
            {listaLibros.map((libro) => {
              const puedeGestionar = libro.dmId === usuario.id || usuario.esAdmin;
              return (
                <article key={libro.id} className="tarjeta-libro">
                  <p>{libro.titulo}</p>
                  <button type="button" className="boton boton--secundario" onClick={() => manejarVer(libro)}>
                    {TEXTO_BOTON_VER_LIBRO}
                  </button>
                  {usuario.esAdmin && (
                    <button type="button" className="boton boton--secundario" onClick={() => manejarCambiarJuego(libro)}>
                      {TEXTO_BOTON_CAMBIAR_CATEGORIA}
                    </button>
                  )}
                  {puedeGestionar && (
                    <button type="button" className="boton boton--peligro" onClick={() => manejarBorrar(libro)}>
                      {TEXTO_BOTON_BORRAR_LIBRO}
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        ))
      )}
    </section>
  );
}