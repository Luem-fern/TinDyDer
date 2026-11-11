import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSesion } from "../context/ProveedorSesion";
import { EnlacesRecuperacion } from "../components/EnlacesRecuperacion";
import { RUTA_MESAS } from "../constants/reglas";

export function LoginPage() {
  const { entrar } = useSesion();
  const navegar = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setCargando(true);
    setMensajeError(null);
    try {
      await entrar({ email: email.trim(), password });
      navegar(RUTA_MESAS);
    } catch (errorLogin) {
      setMensajeError(errorLogin instanceof Error ? errorLogin.message : "No se pudo iniciar sesión.");
    } finally {
      setCargando(false);
    }
  }

  return (
    <section className="pantalla pantalla--centrada">
      <h1 className="titulo-principal">Mesa de rol</h1>
      <p className="bajada">Entrá con tu email para ver las mesas.</p>

      <form className="formulario" onSubmit={manejarEnvio}>
        <label className="campo">
          <span>Email</span>
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
          />
        </label>
        <label className="campo">
          <span>Contraseña</span>
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(evento) => setPassword(evento.target.value)}
          />
        </label>

        {mensajeError && (
          <>
            <p className="mensaje-error" role="alert">{mensajeError}</p>
            <EnlacesRecuperacion />
          </>
        )}

        <button type="submit" className="boton boton--principal" disabled={cargando}>
          {cargando ? "Entrando…" : "Entrar"}
        </button>
      </form>

      <p className="pie-pantalla">
        ¿Todavía no tenés cuenta? <Link to="/registro">Crear cuenta</Link>
      </p>
    </section>
  );
}