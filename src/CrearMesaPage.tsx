
import type { CrearMesaPageProps } from "./tipos/CrearMesaPageProps";
import { useRef, useState, type SubmitEvent } from "react";
import { supabase } from "./supabaseClient";
import type { Modalidad } from "./tipos/Modalidad";
import {
  TABLA_MESAS,
  BUCKET_FOTOS_MESAS,
  TIPOS_IMAGEN_ACEPTADOS,
  TIPOS_IMAGEN_PERMITIDOS,
  BYTES_POR_MEGABYTE,
  TAMANO_MAXIMO_FOTO_MEGABYTES,
  LONGITUD_MAXIMA_DESCRIPCION,
  MODALIDAD_VIRTUAL,
  MODALIDAD_PRESENCIAL,
  MINIMO_JUGADORES_MESA,
  MAXIMO_JUGADORES_MESA,
  MENSAJE_CAMPOS_MESA_VACIOS,
  MENSAJE_DESCRIPCION_VACIA,
  MENSAJE_CUPO_INVALIDO,
  MENSAJE_FECHA_PASADA,
  MENSAJE_FOTO_TIPO_INVALIDO,
  MENSAJE_FOTO_MUY_PESADA,
  MENSAJE_FOTO_NO_SUBIDA,
  MENSAJE_MESA_CREADA,
  TEXTO_BOTON_CREAR_MESA,
  TEXTO_BOTON_CREANDO_MESA,
  COLOR_ERROR,
} from "./constantes";



export default function CrearMesaPage({ idDm, alCrearMesa }: CrearMesaPageProps) {
  const [tipoJuego, setTipoJuego] = useState("");
  const [descripcionMesa, setDescripcionMesa] = useState("");
  const [cupoJugadores, setCupoJugadores] = useState(MINIMO_JUGADORES_MESA);
  const [lugarMesa, setLugarMesa] = useState("");
  const [fechaHoraMesa, setFechaHoraMesa] = useState("");
  const [modalidadMesa, setModalidadMesa] = useState<Modalidad>(MODALIDAD_PRESENCIAL);
  const [fotoElegida, setFotoElegida] = useState<File | null>(null);
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [mensajeExito, setMensajeExito] = useState<string | null>(null);
  const [creandoMesa, setCreandoMesa] = useState(false);
  const referenciaInputFoto = useRef<HTMLInputElement>(null);

  function validarMesa(): string | null {
    if (tipoJuego.trim() === "" || lugarMesa.trim() === "" || fechaHoraMesa === "") {
      return MENSAJE_CAMPOS_MESA_VACIOS;
    }
    if (descripcionMesa.trim() === "") {
      return MENSAJE_DESCRIPCION_VACIA;
    }
    if (cupoJugadores < MINIMO_JUGADORES_MESA || cupoJugadores > MAXIMO_JUGADORES_MESA) {
      return MENSAJE_CUPO_INVALIDO;
    }
    if (new Date(fechaHoraMesa).getTime() <= Date.now()) {
      return MENSAJE_FECHA_PASADA;
    }
    if (fotoElegida !== null) {
      if (!TIPOS_IMAGEN_PERMITIDOS.includes(fotoElegida.type)) {
        return MENSAJE_FOTO_TIPO_INVALIDO;
      }
      if (fotoElegida.size > TAMANO_MAXIMO_FOTO_MEGABYTES * BYTES_POR_MEGABYTE) {
        return MENSAJE_FOTO_MUY_PESADA;
      }
    }
    return null;
  }

  // Devuelve la URL pública de la foto, o null si no se pudo subir.
  async function subirFoto(archivo: File): Promise<string | null> {
    const rutaArchivo = `${idDm}/${Date.now()}-${crypto.randomUUID()}`;

    const { error: errorSubida } = await supabase.storage
      .from(BUCKET_FOTOS_MESAS)
      .upload(rutaArchivo, archivo, { contentType: archivo.type });

    if (errorSubida) return null;

    const { data: datosPublicos } = supabase.storage
      .from(BUCKET_FOTOS_MESAS)
      .getPublicUrl(rutaArchivo);

    return datosPublicos.publicUrl;
  }

  async function handleSubmit(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    setMensajeError(null);
    setMensajeExito(null);

    const errorValidacion = validarMesa();
    if (errorValidacion !== null) {
      setMensajeError(errorValidacion);
      return;
    }

    setCreandoMesa(true);

    let urlFoto: string | null = null;
    if (fotoElegida !== null) {
      urlFoto = await subirFoto(fotoElegida);
      if (urlFoto === null) {
        setCreandoMesa(false);
        setMensajeError(MENSAJE_FOTO_NO_SUBIDA);
        return;
      }
    }

    const { error: errorInsert } = await supabase.from(TABLA_MESAS).insert({
      dm_id: idDm,
      tipo_juego: tipoJuego.trim(),
      descripcion: descripcionMesa.trim(),
      max_jugadores: cupoJugadores,
      lugar: lugarMesa.trim(),
      fecha_hora: new Date(fechaHoraMesa).toISOString(),
      modalidad: modalidadMesa,
      foto_url: urlFoto,
    });

    setCreandoMesa(false);

    if (errorInsert) {
      setMensajeError(errorInsert.message);
      return;
    }

    setTipoJuego("");
    setDescripcionMesa("");
    setCupoJugadores(MINIMO_JUGADORES_MESA);
    setLugarMesa("");
    setFechaHoraMesa("");
    setModalidadMesa(MODALIDAD_PRESENCIAL);
    setFotoElegida(null);
    if (referenciaInputFoto.current !== null) {
      referenciaInputFoto.current.value = "";
    }
    setMensajeExito(MENSAJE_MESA_CREADA);
    alCrearMesa();
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Crear mesa</h2>

      <label>
        Tipo de juego
        <input value={tipoJuego} onChange={(cambio) => setTipoJuego(cambio.target.value)} />
      </label>

      <label>
        Descripción
        <textarea
          value={descripcionMesa}
          maxLength={LONGITUD_MAXIMA_DESCRIPCION}
          onChange={(cambio) => setDescripcionMesa(cambio.target.value)}
        />
      </label>

      <label>
        Cantidad máxima de jugadores
        <input
          type="number"
          min={MINIMO_JUGADORES_MESA}
          max={MAXIMO_JUGADORES_MESA}
          value={cupoJugadores}
          onChange={(cambio) => setCupoJugadores(Number(cambio.target.value))}
        />
      </label>

      <label>
        Lugar o link de la sala
        <input value={lugarMesa} onChange={(cambio) => setLugarMesa(cambio.target.value)} />
      </label>

      <label>
        Fecha y hora
        <input
          type="datetime-local"
          value={fechaHoraMesa}
          onChange={(cambio) => setFechaHoraMesa(cambio.target.value)}
        />
      </label>

      <label>
        Foto de la mesa (opcional)
        <input
          ref={referenciaInputFoto}
          type="file"
          accept={TIPOS_IMAGEN_ACEPTADOS}
          onChange={(cambio) => setFotoElegida(cambio.target.files?.[0] ?? null)}
        />
      </label>

      <fieldset>
        <legend>Modalidad</legend>
        <label>
          <input
            type="radio"
            name="modalidad"
            value={MODALIDAD_PRESENCIAL}
            checked={modalidadMesa === MODALIDAD_PRESENCIAL}
            onChange={() => setModalidadMesa(MODALIDAD_PRESENCIAL)}
          />
          Presencial
        </label>
        <label>
          <input
            type="radio"
            name="modalidad"
            value={MODALIDAD_VIRTUAL}
            checked={modalidadMesa === MODALIDAD_VIRTUAL}
            onChange={() => setModalidadMesa(MODALIDAD_VIRTUAL)}
          />
          Virtual
        </label>
      </fieldset>

      {mensajeError !== null && <p style={{ color: COLOR_ERROR }}>{mensajeError}</p>}
      {mensajeExito !== null && <p>{mensajeExito}</p>}

      <button type="submit" disabled={creandoMesa}>
        {creandoMesa ? TEXTO_BOTON_CREANDO_MESA : TEXTO_BOTON_CREAR_MESA}
      </button>
    </form>
  );
}