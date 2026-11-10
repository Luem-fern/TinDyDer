import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSesion } from "../context/ProveedorSesion";
import { RUTA_MESAS } from "../constants/reglas";
import type { Rol } from "../types/Rol";

const CAMPOS_VACIOS = { email: "", idUsuario: "", nombre: "", password: "" };

export function RegistroPage() {
  const { registrarse } = useSesion();
  const navegar = useNavigate();
  const [campos, setCampos] = useState(CAMPOS_VACIOS);
  const [rol, setRol] = useState<Rol>("JUGADOR");
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  function actualizarCampo(nombreCampo: keyof typeof CAMPOS_VACIOS, valor: string) {
    setCampos((camposAnteriores) => ({ ...camposAnteriores, [nombreCampo]: valor }));
  }

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setCargando(true);
    setMensajeError(null);
    try {
      await registrarse({ ...campos, idUsuario: campos.idUsuario.trim(), rol });
      navegar(RUTA_MESAS);
    } catch (errorRegistro) {
      setMensajeError(errorRegistro instanceof Error ? errorRegistro.message : "No se pudo crear la cuenta.");
    } finally {
      setCargando(false);
    }
  }

  return (
    <section className="pantalla pantalla--centrada">
      <h1 className="titulo-principal">Crear cuenta</h1>

      <form className="formulario" onSubmit={manejarEnvio}>
        <fieldset className="campo campo--fila">
          <legend>Vas a usar la app como</legend>
          <label>
            <input type="radio" name="rol" checked={rol === "JUGADOR"} onChange={() => setRol("JUGADOR")} />
            Jugador
          </label>
          <label>
            <input type="radio" name="rol" checked={rol === "DM"} onChange={() => setRol("DM")} />
            Director de juego (DM)
          </label>
        </fieldset>

        <label className="campo">
          <span>Email</span>
          <input type="email" autoComplete="email" value={campos.email} onChange={(evento) => actualizarCampo("email", evento.target.value)} />
        </label>
        <label className="campo">
          <span>ID de usuario</span>
          <input autoComplete="username" value={campos.idUsuario} onChange={(evento) => actualizarCampo("idUsuario", evento.target.value)} />
        </label>
        <label className="campo">
          <span>Nombre</span>
          <input autoComplete="name" value={campos.nombre} onChange={(evento) => actualizarCampo("nombre", evento.target.value)} />
        </label>
        <label className="campo">
          <span>Contraseña</span>
          <input type="password" autoComplete="new-password" value={campos.password} onChange={(evento) => actualizarCampo("password", evento.target.value)} />
        </label>

        {mensajeError && (
          <p className="mensaje-error" role="alert">
            {mensajeError}
          </p>
        )}

        <button type="submit" className="boton boton--principal" disabled={cargando}>
          {cargando ? "Creando cuenta…" : "Crear cuenta"}
        </button>
      </form>

      <p className="pie-pantalla">
        ¿Ya tenés cuenta? <Link to="/login">Entrar</Link>
      </p>
    </section>
  );
}
