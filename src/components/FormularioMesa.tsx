import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  LARGO_MAXIMO_DESCRIPCION,
  MAXIMO_JUGADORES_MAXIMO,
  MAXIMO_JUGADORES_MINIMO,
} from "../constants/reglas";
import type { NuevaMesa } from "../types/NuevaMesa";

interface PropsFormularioMesa {
  valorInicial?: NuevaMesa;
  textoBoton: string;
  onGuardar: (mesa: NuevaMesa) => Promise<void>;
}

const VALOR_VACIO: NuevaMesa = {
  tipoJuego: "",
  maximoJugadores: MAXIMO_JUGADORES_MINIMO,
  lugar: "",
  fechaHora: "",
  esVirtual: false,
  descripcion: "",
  fotoUrl: undefined,
};

export function FormularioMesa({ valorInicial, textoBoton, onGuardar }: PropsFormularioMesa) {
  const [datos, setDatos] = useState<NuevaMesa>(valorInicial ?? VALOR_VACIO);
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);

  function actualizarCampo<Campo extends keyof NuevaMesa>(campo: Campo, valor: NuevaMesa[Campo]) {
    setDatos((datosAnteriores) => ({ ...datosAnteriores, [campo]: valor }));
  }

  function cargarFoto(evento: ChangeEvent<HTMLInputElement>) {
    const archivoElegido = evento.target.files?.[0];
    if (!archivoElegido) return;
    const lector = new FileReader();
    lector.onload = () => actualizarCampo("fotoUrl", lector.result as string);
    lector.readAsDataURL(archivoElegido);
  }

  function validar(): string | null {
    if (!datos.tipoJuego.trim()) return "Falta indicar el tipo de juego.";
    if (datos.maximoJugadores < MAXIMO_JUGADORES_MINIMO || datos.maximoJugadores > MAXIMO_JUGADORES_MAXIMO) {
      return `La mesa admite entre ${MAXIMO_JUGADORES_MINIMO} y ${MAXIMO_JUGADORES_MAXIMO} jugadores.`;
    }
    if (!datos.lugar.trim()) return "Contanos dónde se juega, aunque sea online.";
    if (!datos.fechaHora) return "Elegí día y hora de la partida.";
    if (datos.descripcion.length > LARGO_MAXIMO_DESCRIPCION) {
      return `La descripción no puede pasar los ${LARGO_MAXIMO_DESCRIPCION} caracteres.`;
    }
    return null;
  }

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const errorDetectado = validar();
    if (errorDetectado) {
      setMensajeError(errorDetectado);
      return;
    }
    setMensajeError(null);
    setGuardando(true);
    try {
      await onGuardar(datos);
    } catch (errorGuardado) {
      setMensajeError(errorGuardado instanceof Error ? errorGuardado.message : "No se pudo guardar.");
    } finally {
      setGuardando(false);
    }
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio} noValidate>
      <label className="campo">
        <span>Tipo de juego</span>
        <input
          list="juegos-sugeridos"
          value={datos.tipoJuego}
          onChange={(evento) => actualizarCampo("tipoJuego", evento.target.value)}
          placeholder="Dungeons & Dragons 5e"
        />
        <datalist id="juegos-sugeridos">
          <option value="Dungeons & Dragons 5e" />
          <option value="Pathfinder 2e" />
          <option value="Call of Cthulhu" />
        </datalist>
      </label>

      <label className="campo">
        <span>Jugadores máximos</span>
        <input
          type="number"
          min={MAXIMO_JUGADORES_MINIMO}
          max={MAXIMO_JUGADORES_MAXIMO}
          value={datos.maximoJugadores}
          onChange={(evento) => actualizarCampo("maximoJugadores", Number(evento.target.value))}
        />
      </label>

      <label className="campo">
        <span>Dónde se juega</span>
        <input
          value={datos.lugar}
          onChange={(evento) => actualizarCampo("lugar", evento.target.value)}
          placeholder="Casa de alguien, Palermo"
        />
      </label>

      <label className="campo">
        <span>Día y hora</span>
        <input
          type="datetime-local"
          value={datos.fechaHora}
          onChange={(evento) => actualizarCampo("fechaHora", evento.target.value)}
        />
      </label>

      <fieldset className="campo campo--fila">
        <legend>Modalidad</legend>
        <label>
          <input
            type="radio"
            name="modalidad"
            checked={!datos.esVirtual}
            onChange={() => actualizarCampo("esVirtual", false)}
          />
          Presencial
        </label>
        <label>
          <input
            type="radio"
            name="modalidad"
            checked={datos.esVirtual}
            onChange={() => actualizarCampo("esVirtual", true)}
          />
          Virtual
        </label>
      </fieldset>

      <label className="campo">
        <span>Foto (opcional)</span>
        <input type="file" accept="image/*" onChange={cargarFoto} />
      </label>

      <label className="campo">
        <span>
          Descripción corta ({datos.descripcion.length}/{LARGO_MAXIMO_DESCRIPCION})
        </span>
        <textarea
          rows={4}
          value={datos.descripcion}
          onChange={(evento) => actualizarCampo("descripcion", evento.target.value)}
          placeholder="Qué tipo de campaña es, para qué nivel, qué esperás de los jugadores."
        />
      </label>

      {mensajeError && (
        <p className="mensaje-error" role="alert">
          {mensajeError}
        </p>
      )}

      <button type="submit" className="boton boton--principal" disabled={guardando}>
        {guardando ? "Guardando…" : textoBoton}
      </button>
    </form>
  );
}
