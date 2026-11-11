
import { useState, type FormEvent } from "react";
import { supabase } from "../supabaseClient";

const RUTA_NUEVA_CONTRASENA = "/nueva-contrasena";

export function RecuperarContrasenaPage() {
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}${RUTA_NUEVA_CONTRASENA}`,
    });
    // Siempre mostramos lo mismo, exista o no el email.
    setEnviado(true);
  }

  if (enviado) {
    return <p>Si el email está registrado, te llegó un mensaje para cambiar la contraseña.</p>;
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <label className="campo">
        <span>Email de tu cuenta</span>
        <input type="email" value={email} onChange={(evento) => setEmail(evento.target.value)} />
      </label>
      <button type="submit" className="boton boton--principal">Enviar enlace</button>
    </form>
  );
}