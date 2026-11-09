

import { useId, useRef, useState, type SyntheticEvent } from "react";
import type { Modalidad } from "./tipos/Modalidad";
import type { DatosMesa } from "./tipos/DatosMesa";
import type { FormularioMesaProps } from "./tipos/FormularioMesaProps";
import { validarDatosMesa } from "./mesas/validarMesa";
import {
  TIPOS_IMAGEN_ACEPTADOS,
  LONGITUD_MAXIMA_DESCRIPCION,
  MODALIDAD_VIRTUAL,
  MODALIDAD_PRESENCIAL,
  MINIMO_JUGADORES_MESA,
  MAXIMO_JUGADORES_MESA,
  MENSAJE_MESA_CREADA,
  TEXTO_BOTON_GUARDANDO,
  TEXTO_BOTON_CANCELAR,
  TEXTO_FOTO_NUEVA,
  COLOR_ERROR,
} from "./constantes";

const DATOS_VACIOS: DatosMesa = {
  tipoJuego: "",
  descripcion: "",
  cupoJugadores: MINIMO_JUGADORES_MESA,
  lugar: "",
  fechaHora: "",
  modalidad: MODALIDAD_PRESENCIAL,
};

export default function FormularioMesa({
  valoresIniciales,
  textoBoton,
  alEnviar,
  alCancelar,
}: FormularioMesaProps) {
  const datosBase = valoresIniciales ?? DATOS_VACIOS;
  const esEdicion = valoresIniciales !== undefined;
  const idGrupo = useId();

  const [tipoJuego, setTipoJuego] = useState(datosBase.tipoJuego);
  const [descripcion, setDescripcion] = useState(datosBase.descripcion);
  const [cupoJugadores, setCupoJugadores] = useState(datosBase.cupoJugadores);
  const [lugar, setLugar] = useState(datosBase.lugar);
  const [fechaHora, setFechaHora] = useState(datosBase.fechaHora);
  const [modalidad, setModalidad] = useState<Modalidad>(datosBase.modalidad);
  const [fotoElegida, setFotoElegida] = useState<File | null>(null);
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [mensajeExito, setMensajeExito] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const referenciaInputFoto = useRef<HTMLInputElement>(null);

  async function handleSubmit(evento: SyntheticEvent<HTMLFormElement>) {
    evento.preventDefault();
    setMensajeError(null);
    setMensajeExito(null);

    const datos: DatosMesa = {
      tipoJuego: tipoJuego.trim(),
      descripcion: descripcion.trim(),
      cupoJugadores,
      lugar: lugar.trim(),
      fechaHora,
      modalidad,
    };

    const errorValidacion = validarDatosMesa(datos, fotoElegida);
    if (errorValidacion !== null) {
      setMensajeError(errorValidacion);
      return;
    }

    setEnviando(true);
    const errorEnvio = await alEnviar(datos, fotoElegida);
    setEnviando(false);

    if (errorEnvio !== null) {
      setMensajeError(errorEnvio);
      return;
    }

    if (!esEdicion) {
      setTipoJuego("");
      setDescripcion("");
      setCupoJugadores(MINIMO_JUGADORES_MESA);
      setLugar("");
      setFechaHora("");
      setModalidad(MODALIDAD_PRESENCIAL);
      setFotoElegida(null);
      if (referenciaInputFoto.current !== null) {
        referenciaInputFoto.current.value = "";
      }
      setMensajeExito(MENSAJE_MESA_CREADA);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Tipo de juego
        <input value={tipoJuego} onChange={(cambio) => setTipoJuego(cambio.target.value)} />
      </label>

      <label>
        Descripción
        <textarea
          value={descripcion}
          maxLength={LONGITUD_MAXIMA_DESCRIPCION}
          onChange={(cambio) => setDescripcion(cambio.target.value)}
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
        <input value={lugar} onChange={(cambio) => setLugar(cambio.target.value)} />
      </label>

      <label>
        Fecha y hora
        <input
          type="datetime-local"
          value={fechaHora}
          onChange={(cambio) => setFechaHora(cambio.target.value)}
        />
      </label>

      <label>
        {esEdicion ? TEXTO_FOTO_NUEVA : "Foto de la mesa (opcional)"}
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
            name={`modalidad-${idGrupo}`}
            value={MODALIDAD_PRESENCIAL}
            checked={modalidad === MODALIDAD_PRESENCIAL}
            onChange={() => setModalidad(MODALIDAD_PRESENCIAL)}
          />
          Presencial
        </label>
        <label>
          <input
            type="radio"
            name={`modalidad-${idGrupo}`}
            value={MODALIDAD_VIRTUAL}
            checked={modalidad === MODALIDAD_VIRTUAL}
            onChange={() => setModalidad(MODALIDAD_VIRTUAL)}
          />
          Virtual
        </label>
      </fieldset>

      {mensajeError !== null && <p style={{ color: COLOR_ERROR }}>{mensajeError}</p>}
      {mensajeExito !== null && <p>{mensajeExito}</p>}

      <button type="submit" disabled={enviando}>
        {enviando ? TEXTO_BOTON_GUARDANDO : textoBoton}
      </button>

      {alCancelar !== undefined && (
        <button type="button" onClick={alCancelar}>
          {TEXTO_BOTON_CANCELAR}
        </button>
      )}
    </form>
  );
}