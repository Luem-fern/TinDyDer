
import { useState, type SyntheticEvent } from "react";
import { supabase } from "../supabaseClient";
import { RecuperarCuentaProps } from "../tipos/usuario/RecuperarCuentaProps";
import { FUNCION_RECUPERAR_ID, MENSAJE_ERROR_RECUPERAR, MENSAJE_FALTA_MAIL, MENSAJE_LINK_CONTRASENA, MENSAJE_REVISA_MAIL, TEXTO_AYUDA_RECUPERAR_CONTRASENA, TEXTO_AYUDA_RECUPERAR_ID, TEXTO_BOTON_ENVIANDO, TEXTO_TITULO_RECUPERAR_CONTRASENA, TEXTO_TITULO_RECUPERAR_ID, TEXTO_VOLVER_A_INGRESAR } from "../constants/usuario";
import { TEXTO_BOTON_ENVIAR } from "../constants/chat";
import { COLOR_ERROR } from "../constants/comunes";


export default function RecuperarCuentaPage({ modo, alVolver }: RecuperarCuentaProps) {
  const [emailUsuario, setEmailUsuario] = useState("");
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [mensajeExito, setMensajeExito] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const esRecuperarId = modo === "recuperarId";

  async function handleSubmit(evento: SyntheticEvent<HTMLFormElement>) {
    evento.preventDefault();
    setMensajeError(null);
    setMensajeExito(null);

    const mailLimpio = emailUsuario.trim();
    if (mailLimpio === "") {
      setMensajeError(MENSAJE_FALTA_MAIL);
      return;
    }

    setEnviando(true);

    if (esRecuperarId) {
      const { error: errorFuncion } = await supabase.functions.invoke(FUNCION_RECUPERAR_ID, {
        body: { email: mailLimpio },
      });
      setEnviando(false);

      if (errorFuncion) {
        setMensajeError(MENSAJE_ERROR_RECUPERAR);
        return;
      }
      setMensajeExito(MENSAJE_REVISA_MAIL);
      return;
    }

    const { error: errorReset } = await supabase.auth.resetPasswordForEmail(mailLimpio, {
      redirectTo: window.location.origin,
    });
    setEnviando(false);

    if (errorReset) {
      setMensajeError(errorReset.message);
      return;
    }
    setMensajeExito(MENSAJE_LINK_CONTRASENA);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>{esRecuperarId ? TEXTO_TITULO_RECUPERAR_ID : TEXTO_TITULO_RECUPERAR_CONTRASENA}</h1>
      <p>{esRecuperarId ? TEXTO_AYUDA_RECUPERAR_ID : TEXTO_AYUDA_RECUPERAR_CONTRASENA}</p>

      <label>
        Email
        <input
          type="email"
          value={emailUsuario}
          onChange={(cambio) => setEmailUsuario(cambio.target.value)}
          required
        />
      </label>

      {mensajeError !== null && <p style={{ color: COLOR_ERROR }}>{mensajeError}</p>}
      {mensajeExito !== null && <p>{mensajeExito}</p>}

      <button type="submit" disabled={enviando}>
        {enviando ? TEXTO_BOTON_ENVIANDO : TEXTO_BOTON_ENVIAR}
      </button>

      <button type="button" onClick={alVolver}>
        {TEXTO_VOLVER_A_INGRESAR}
      </button>
    </form>
  );
}