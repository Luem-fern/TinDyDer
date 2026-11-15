import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
  LARGO_MAXIMO_DESCRIPCION,
  MAXIMO_JUGADORES_MAXIMO,
  MAXIMO_JUGADORES_MINIMO,
} from "../constants/reglas";
import { crearJuego, listarJuegos } from "../services/juegos";
import type { NuevaMesa } from "../types/NuevaMesa";
import type { PropsFormularioMesa } from "../types/PropsFormularioMesa";

const VALOR_NUEVO_JUEGO = "__nuevo__";
const MENSAJE_CARGA_JUEGOS = "No pudimos cargar la lista de juegos.";

const VALOR_VACIO: NuevaMesa = {
  tipoJuego: "",
  maximoJugadores: MAXIMO_JUGADORES_MINIMO,
  lugar: "",
  fechaHora: "",
  esVirtual: false,
  descripcion: "",
  fotoUrl: undefined,
};

function ordenarJuegos(juegos: string[]): string[] {
  return [...juegos].sort((a, b) => a.localeCompare(b, "es"));
}

export function FormularioMesa({ valorInicial, textoBoton, onGuardar }: PropsFormularioMesa) {
  const [datos, setDatos] = useState<NuevaMesa>(valorInicial ?? VALOR_VACIO);
  const [juegos, setJuegos] = useState<string[]>([]);
  const [cargandoJuegos, setCargandoJuegos] = useState(true);
  const [errorJuegos, setErrorJuegos] = useState<string | null>(null);
  const [creandoJuego, setCreandoJuego] = useState(false);
  const [nuevoJuego, setNuevoJuego] = useState("");
  const [guardandoJuego, setGuardandoJuego] = useState(false);
  const [errorJuego, setErrorJuego] = useState<string | null>(null);
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    listarJuegos()
      .then((juegosCargados) => setJuegos(ordenarJuegos(juegosCargados)))
      .catch(() => setErrorJuegos(MENSAJE_CARGA_JUEGOS))
      .finally(() => setCargandoJuegos(false));
  }, []);

  // Si la mesa ya tiene un juego que no está en la lista, lo mostramos igual.
  const opcionesJuego =
    !datos.tipoJuego || juegos.includes(datos.tipoJuego)
      ? juegos
      : ordenarJuegos([...juegos, datos.tipoJuego]);

  function actualizarCampo<Campo extends keyof NuevaMesa>(campo: Campo, valor: NuevaMesa[Campo]) {
    setDatos((datosAnteriores) => ({ ...datosAnteriores, [campo]: valor }));
  }

  function manejarCambioJuego(evento: ChangeEvent<HTMLSelectElement>) {
    const valorElegido = evento.target.value;
    if (valorElegido === VALOR_NUEVO_JUEGO) {
      setCreandoJuego(true);
      return;
    }
    setCreandoJuego(false);
    setErrorJuego(null);
    actualizarCampo("tipoJuego", valorElegido);
  }

  function cancelarCreacionJuego() {
    setCreandoJuego(false);
    setNuevoJuego("");
    setErrorJuego(null);
  }

  async function manejarCreacionJuego() {
    setErrorJuego(null);
    setGuardandoJuego(true);
    try {
      const nombreGuardado = await crearJuego(nuevoJuego);
      setJuegos((juegosAnteriores) =>
        juegosAnteriores.includes(nombreGuardado)
          ? juegosAnteriores
          : ordenarJuegos([...juegosAnteriores, nombreGuardado])
      );
      actualizarCampo("tipoJuego", nombreGuardado);
      setNuevoJuego("");
      setCreandoJuego(false);
    } catch (errorCreacion) {
      setErrorJuego(errorCreacion instanceof Error ? errorCreacion.message : null);
    } finally {
      setGuardandoJuego(false);
    }
  }

  function cargarFoto(evento: ChangeEvent<HTMLInputElement>) {
    const archivoElegido = evento.target.files?.[0];
    if (!archivoElegido) return;
    const lector = new FileReader();
    lector.onload = () => actualizarCampo("fotoUrl", lector.result as string);
    lector.readAsDataURL(archivoElegido);
  }

  function validar(): string | null {
    if (!datos.tipoJuego.trim()) return "Elegí o creá el tipo de juego.";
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
        <select
          value={creandoJuego ? VALOR_NUEVO_JUEGO : datos.tipoJuego}
          onChange={manejarCambioJuego}
          disabled={cargandoJuegos}
        >
          <option value="">{cargandoJuegos ? "Cargando juegos…" : "Elegí un juego"}</option>
          {opcionesJuego.map((juego) => (
            <option key={juego} value={juego}>
              {juego}
            </option>
          ))}
          <option value={VALOR_NUEVO_JUEGO}>+ Crear juego nuevo</option>
        </select>
      </label>

      {errorJuegos && (
        <p className="mensaje-error" role="alert">
          {errorJuegos}
        </p>
      )}

      {creandoJuego && (
        <div className="campo campo--fila">
          <input
            type="text"
            value={nuevoJuego}
            onChange={(evento) => setNuevoJuego(evento.target.value)}
            placeholder="Nombre del juego nuevo"
          />
          <button
            type="button"
            className="boton boton--secundario"
            onClick={manejarCreacionJuego}
            disabled={guardandoJuego || !nuevoJuego.trim()}
          >
            {guardandoJuego ? "Creando…" : "Guardar juego"}
          </button>
          <button type="button" className="boton boton--ghost" onClick={cancelarCreacionJuego}>
            Cancelar
          </button>
        </div>
      )}

      {errorJuego && (
        <p className="mensaje-error" role="alert">
          {errorJuego}
        </p>
      )}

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