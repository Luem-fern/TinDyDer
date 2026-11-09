
import { useState, type SyntheticEvent } from "react";
import { supabase } from "./supabaseClient";
import type { LoginPageProps } from "./tipos/LoginPageProps";
import {
  FUNCION_EMAIL_DE_USUARIO,
  ERROR_CREDENCIALES_SUPABASE,
  ERROR_EMAIL_NO_CONFIRMADO_SUPABASE,
  MENSAJE_CREDENCIALES_INCORRECTAS,
  MENSAJE_EMAIL_NO_CONFIRMADO,
  MENSAJE_USUARIO_VACIO,
  TEXTO_BOTON_INGRESAR,
  TEXTO_BOTON_INGRESANDO,
  TEXTO_OLVIDE_CONTRASENA,
  TEXTO_OLVIDE_ID,
  COLOR_ERROR,
} from "./constantes";

export default function LoginPage({ alCambiarVista }: LoginPageProps) {
  const [usuarioIngresado, setUsuarioIngresado] = useState("");
  const [passwordUsuario, setPasswordUsuario] = useState("");
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [ingresando, setIngresando] = useState(false);

  async function handleSubmit(evento: SyntheticEvent<HTMLFormElement>) {
    evento.preventDefault();
    setMensajeError(null);

    const usuarioLimpio = usuarioIngresado.trim().toLowerCase();
    if (usuarioLimpio === "") {
      setMensajeError(MENSAJE_USUARIO_VACIO);
      return;
    }

    setIngresando(true);

    const { data: emailEncontrado, error: errorBusqueda } = await supabase.rpc(
      FUNCION_EMAIL_DE_USUARIO,
      { usuario_buscado: usuarioLimpio }
    );

    if (errorBusqueda || emailEncontrado === null) {
      setIngresando(false);
      setMensajeError(MENSAJE_CREDENCIALES_INCORRECTAS);
      return;
    }

    const { error: errorLogin } = await supabase.auth.signInWithPassword({
      email: emailEncontrado as string,
      password: passwordUsuario,
    });

    setIngresando(false);

    if (errorLogin) {
      if (errorLogin.message === ERROR_CREDENCIALES_SUPABASE) {
        setMensajeError(MENSAJE_CREDENCIALES_INCORRECTAS);
      } else if (errorLogin.message === ERROR_EMAIL_NO_CONFIRMADO_SUPABASE) {
        setMensajeError(MENSAJE_EMAIL_NO_CONFIRMADO);
      } else {
        setMensajeError(errorLogin.message);
      }
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Ingresar</h1>

      <label>
        ID de usuario
        <input
          value={usuarioIngresado}
          onChange={(cambio) => setUsuarioIngresado(cambio.target.value)}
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

      {mensajeError !== null && <p style={{ color: COLOR_ERROR }}>{mensajeError}</p>}

      <button type="submit" disabled={ingresando}>
        {ingresando ? TEXTO_BOTON_INGRESANDO : TEXTO_BOTON_INGRESAR}
      </button>

      <button type="button" onClick={() => alCambiarVista("recuperarPassword")}>
        {TEXTO_OLVIDE_CONTRASENA}
      </button>
      <button type="button" onClick={() => alCambiarVista("recuperarId")}>
        {TEXTO_OLVIDE_ID}
      </button>
    </form>
  );
}