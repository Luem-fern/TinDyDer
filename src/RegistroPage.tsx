import { useState, type SubmitEvent } from "react";
import { supabase } from "./supabaseClient";
import type { Rol } from "./tipos/Rol";
import {
  ROL_DM,
  ROL_JUGADOR,
  LONGITUD_MINIMA_PASSWORD,
  LONGITUD_MINIMA_USUARIO,
  LONGITUD_MAXIMA_USUARIO,
  PATRON_USUARIO,
  FUNCION_USUARIO_DISPONIBLE,
  MENSAJE_NOMBRE_VACIO,
  MENSAJE_USUARIO_VACIO,
  MENSAJE_USUARIO_INVALIDO,
  MENSAJE_ID_EN_USO,
  MENSAJE_PASSWORD_CORTA,
  MENSAJE_CUENTA_CREADA,
  TEXTO_BOTON_REGISTRAR,
  TEXTO_BOTON_CARGANDO,
  COLOR_ERROR,
} from "./constantes";

function esUsuarioValido(usuarioPosible: string): boolean {
  const largoUsuario = usuarioPosible.length;
  return (
    largoUsuario >= LONGITUD_MINIMA_USUARIO &&
    largoUsuario <= LONGITUD_MAXIMA_USUARIO &&
    PATRON_USUARIO.test(usuarioPosible)
  );
}

export default function RegistroPage() {
  const [emailUsuario, setEmailUsuario] = useState("");
  const [usuarioNuevo, setUsuarioNuevo] = useState("");
  const [nombreUsuario, setNombreUsuario] = useState("");
  const [passwordUsuario, setPasswordUsuario] = useState("");
  const [rolElegido, setRolElegido] = useState<Rol>(ROL_JUGADOR);
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [registrando, setRegistrando] = useState(false);
  const [cuentaCreada, setCuentaCreada] = useState(false);

  function validarFormulario(usuarioLimpio: string): string | null {
    if (nombreUsuario.trim() === "") return MENSAJE_NOMBRE_VACIO;
    if (usuarioLimpio === "") return MENSAJE_USUARIO_VACIO;
    if (!esUsuarioValido(usuarioLimpio)) return MENSAJE_USUARIO_INVALIDO;
    if (passwordUsuario.length < LONGITUD_MINIMA_PASSWORD) return MENSAJE_PASSWORD_CORTA;
    return null;
  }

  async function handleSubmit(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    setMensajeError(null);

    const usuarioLimpio = usuarioNuevo.trim().toLowerCase();

    const errorValidacion = validarFormulario(usuarioLimpio);
    if (errorValidacion !== null) {
      setMensajeError(errorValidacion);
      return;
    }

    setRegistrando(true);

    const { data: estaDisponible } = await supabase.rpc(FUNCION_USUARIO_DISPONIBLE, {
      usuario_buscado: usuarioLimpio,
    });

    if (estaDisponible === false) {
      setRegistrando(false);
      setMensajeError(MENSAJE_ID_EN_USO);
      return;
    }

    const { error: errorRegistro } = await supabase.auth.signUp({
      email: emailUsuario,
      password: passwordUsuario,
      options: {
        data: {
          usuario: usuarioLimpio,
          nombre: nombreUsuario.trim(),
          rol: rolElegido,
        },
      },
    });

    setRegistrando(false);

    if (errorRegistro) {
      setMensajeError(errorRegistro.message);
      return;
    }

    setCuentaCreada(true);
  }

  if (cuentaCreada) {
    return <p>{MENSAJE_CUENTA_CREADA}</p>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Crear cuenta</h1>

      <label>
        Nombre
        <input value={nombreUsuario} onChange={(cambio) => setNombreUsuario(cambio.target.value)} />
      </label>

      <label>
        ID de usuario
        <input
          value={usuarioNuevo}
          onChange={(cambio) => setUsuarioNuevo(cambio.target.value)}
        />
      </label>

      <label>
        Email
        <input
          type="email"
          value={emailUsuario}
          onChange={(cambio) => setEmailUsuario(cambio.target.value)}
          required
        />
      </label>

      <label>
        Contraseña
        <input
          type="password"
          value={passwordUsuario}
          onChange={(cambio) => setPasswordUsuario(cambio.target.value)}
          required
        />
      </label>

      <fieldset>
        <legend>¿Cómo vas a usar la app?</legend>
        <label>
          <input
            type="radio"
            name="rol"
            value={ROL_JUGADOR}
            checked={rolElegido === ROL_JUGADOR}
            onChange={() => setRolElegido(ROL_JUGADOR)}
          />
          Jugador (busco mesas)
        </label>
        <label>
          <input
            type="radio"
            name="rol"
            value={ROL_DM}
            checked={rolElegido === ROL_DM}
            onChange={() => setRolElegido(ROL_DM)}
          />
          DM (creo mesas)
        </label>
      </fieldset>

      {mensajeError !== null && <p style={{ color: COLOR_ERROR }}>{mensajeError}</p>}

      <button type="submit" disabled={registrando}>
        {registrando ? TEXTO_BOTON_CARGANDO : TEXTO_BOTON_REGISTRAR}
      </button>
    </form>
  );
}