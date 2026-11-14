import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import { RUTA_LOGIN, RUTA_MESAS } from "../constants/reglas";

const MENSAJE_CONFIRMAR_EMAIL = "Te enviamos un mail para confirmar tu cuenta.";

export function RegistroPage() {
  const navegar = useNavigate();
  const [email, setEmail] = useState("");
  const [nombre, setNombre] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  async function manejarRegistro(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setError("");
    setMensaje("");
    setCargando(true);

    const { data, error: errorRegistro } = await supabase.auth.signUp({
      email: email.trim(),
      password: contrasena,
      options: {
        data: { nombre: nombre.trim() },
      },
    });

    setCargando(false);

    if (errorRegistro) {
      setError(`No pudimos crear la cuenta: ${errorRegistro.message}`);
      return;
    }

    // Si Supabase pide confirmar el email, todavía no hay sesión.
    if (data.session) {
      navegar(RUTA_MESAS);
    } else {
      setMensaje(MENSAJE_CONFIRMAR_EMAIL);
    }
  }

  return (
    <div>
      <h1>Crear cuenta</h1>

      <form className="formulario" onSubmit={manejarRegistro}>
        <label className="campo">
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
            required
          />
        </label>

        <label className="campo">
          <span>Nombre</span>
          <input
            type="text"
            value={nombre}
            onChange={(evento) => setNombre(evento.target.value)}
            required
          />
        </label>

        <label className="campo">
          <span>Contraseña</span>
          <input
            type="password"
            value={contrasena}
            onChange={(evento) => setContrasena(evento.target.value)}
            required
          />
        </label>

        {error && <p role="alert">{error}</p>}
        {mensaje && <p>{mensaje}</p>}

        <button type="submit" className="boton boton--principal" disabled={cargando}>
          {cargando ? "Creando cuenta..." : "Crear cuenta"}
        </button>
      </form>

      <p>
        ¿Ya tenés cuenta? <Link to={RUTA_LOGIN}>Entrar</Link>
      </p>
    </div>
  );
}