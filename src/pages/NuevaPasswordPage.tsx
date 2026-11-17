
import { useState, type SyntheticEvent } from "react";
import { supabase } from "../supabaseClient";
import type { NuevaPasswordProps } from "../tipos/usuario/NuevaPasswordProps";
import {  COLOR_ERROR } from "../constants/comunes";
import { LONGITUD_MINIMA_PASSWORD, MENSAJE_CONTRASENA_CAMBIADA, MENSAJE_PASSWORD_CORTA, TEXTO_BOTON_GUARDAR_CONTRASENA, TEXTO_TITULO_NUEVA_CONTRASENA } from "../constants/usuario";
import { TEXTO_BOTON_GUARDANDO } from "../constants/mesa";
 

export default function NuevaPasswordPage({ alTerminar }: NuevaPasswordProps) {
  const [nuevaPassword, setNuevaPassword] = useState("");
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);

  async function handleSubmit(evento: SyntheticEvent<HTMLFormElement>) {
    evento.preventDefault();
    setMensajeError(null);

    if (nuevaPassword.length < LONGITUD_MINIMA_PASSWORD) {
      setMensajeError(MENSAJE_PASSWORD_CORTA);
      return;
    }

    setGuardando(true);
    const { error: errorActualizacion } = await supabase.auth.updateUser({
      password: nuevaPassword,
    });
    setGuardando(false);

    if (errorActualizacion) {
      setMensajeError(errorActualizacion.message);
      return;
    }

    window.alert(MENSAJE_CONTRASENA_CAMBIADA);
    alTerminar();
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>{TEXTO_TITULO_NUEVA_CONTRASENA}</h1>

      <label>
        Contraseña nueva
        <input
          type="password"
          value={nuevaPassword}
          onChange={(cambio) => setNuevaPassword(cambio.target.value)}
          required
        />
      </label>

      {mensajeError !== null && <p style={{ color: COLOR_ERROR }}>{mensajeError}</p>}

      <button type="submit" disabled={guardando}>
        {guardando ? TEXTO_BOTON_GUARDANDO : TEXTO_BOTON_GUARDAR_CONTRASENA}
      </button>
    </form>
  );
}