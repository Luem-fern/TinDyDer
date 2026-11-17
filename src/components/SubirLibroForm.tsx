
import { useState, type FormEvent } from "react";
import { subirLibro } from "../libro/service/libroService";
import type { PropsSubirLibroForm } from "../libro/tipo/PropsSubirLibroForm";
import { TIPO_MIME_LIBRO } from "../constants/limitesLitro";
import { MENSAJE_ERROR_SUBIR_LIBRO, MENSAJE_FALTA_ARCHIVO, TEXTO_BOTON_SUBIENDO_LIBRO, TEXTO_BOTON_SUBIR_LIBRO, TEXTO_ETIQUETA_ARCHIVO, TEXTO_ETIQUETA_JUEGO,
  TEXTO_ETIQUETA_TITULO, TEXTO_TITULO_SUBIR_LIBRO, } from "../constants/textosLibro";

export function SubirLibroForm({ alSubir }: PropsSubirLibroForm) {
  const [tipoJuego, setTipoJuego] = useState("");
  const [titulo, setTitulo] = useState("");
  const [archivo, setArchivo] = useState<File | null>(null);
  const [subiendo, setSubiendo] = useState(false);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!archivo) {
      setMensajeError(MENSAJE_FALTA_ARCHIVO);
      return;
    }

    setSubiendo(true);
    setMensajeError(null);
    try {
      await subirLibro({ tipoJuego, titulo, archivo });
      setTipoJuego("");
      setTitulo("");
      setArchivo(null);
      alSubir();
    } catch (errorSubida) {
      setMensajeError(errorSubida instanceof Error ? errorSubida.message : MENSAJE_ERROR_SUBIR_LIBRO);
    } finally {
      setSubiendo(false);
    }
  }

  return (
    <form className="formulario-libro" onSubmit={manejarEnvio}>
      <h2 className="subtitulo">{TEXTO_TITULO_SUBIR_LIBRO}</h2>

      <label>
        {TEXTO_ETIQUETA_JUEGO}
        <input value={tipoJuego} onChange={(evento) => setTipoJuego(evento.target.value)} required />
      </label>

      <label>
        {TEXTO_ETIQUETA_TITULO}
        <input value={titulo} onChange={(evento) => setTitulo(evento.target.value)} required />
      </label>

      <label>
        {TEXTO_ETIQUETA_ARCHIVO}
        <input
          type="file"
          accept={TIPO_MIME_LIBRO}
          onChange={(evento) => setArchivo(evento.target.files?.[0] ?? null)}
        />
      </label>

      {mensajeError && (
        <p className="mensaje-error" role="alert">
          {mensajeError}
        </p>
      )}

      <button type="submit" className="boton boton--principal" disabled={subiendo}>
        {subiendo ? TEXTO_BOTON_SUBIENDO_LIBRO : TEXTO_BOTON_SUBIR_LIBRO}
      </button>
    </form>
  );
}