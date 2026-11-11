
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import { RUTA_LOGIN } from "../constants/reglas";

export function NuevaContrasenaPage() {
  const navegar = useNavigate();
  const [nuevaContrasena, setNuevaContrasena] = useState("");
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const { error } = await supabase.auth.updateUser({ password: nuevaContrasena });
    if (error) {
      setMensajeError("No se pudo cambiar la contraseña. Pedí un enlace nuevo.");
      return;
    }
    navegar(RUTA_LOGIN);
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <label className="campo">
        <span>Nueva contraseña</span>
        <input type="password" value={nuevaContrasena} onChange={(evento) => setNuevaContrasena(evento.target.value)} />
      </label>
      {mensajeError && <p className="mensaje-error" role="alert">{mensajeError}</p>}
      <button type="submit" className="boton boton--principal">Guardar contraseña</button>
    </form>
  );
}