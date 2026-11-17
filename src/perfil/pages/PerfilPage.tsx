import { useEffect, useState, FormEvent } from "react";
import SelectorAvatar from "../componentes/SelectorAvatar";
import { obtenerPerfil, guardarNombre } from "../service/perfilService";
import { Perfil } from "../../tipos/Perfil";
import { LONGITUD_MINIMA_NOMBRE, LONGITUD_MAXIMA_NOMBRE } from "../../constants/perfil";
import { useSesion } from "../../context/useSesion";
import { Link } from "react-router-dom";
import { RUTA_MESAS } from "../../constants/reglas";

export default function PerfilPage() {
  const sesion = useSesion();
  const idUsuario = sesion.usuario?.id; // AJUSTAR: cambiá "usuario" por el nombre real del campo en ValorSesion

  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [nombreEditado, setNombreEditado] = useState("");
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [mensajeExito, setMensajeExito] = useState<string | null>(null);

  useEffect(() => {
    if (!idUsuario) return;

    obtenerPerfil(idUsuario)
      .then((datos) => {
        setPerfil(datos);
        setNombreEditado(datos.nombre);
      })
      .catch((error: Error) => setMensajeError(error.message));
  }, [idUsuario]);

  async function manejarGuardarNombre(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!idUsuario || !perfil) return;

    setMensajeError(null);
    setMensajeExito(null);

    const nombreLimpio = nombreEditado.trim();
    if (
      nombreLimpio.length < LONGITUD_MINIMA_NOMBRE ||
      nombreLimpio.length > LONGITUD_MAXIMA_NOMBRE
    ) {
      setMensajeError(
        `El nombre tiene que tener entre ${LONGITUD_MINIMA_NOMBRE} y ${LONGITUD_MAXIMA_NOMBRE} caracteres.`
      );
      return;
    }

    if (nombreLimpio === perfil.nombre) return;

    try {
      await guardarNombre(idUsuario, nombreLimpio);
      setPerfil((anterior) => (anterior ? { ...anterior, nombre: nombreLimpio } : anterior));
      setNombreEditado(nombreLimpio);
      setMensajeExito("Nombre actualizado.");
    } catch (error) {
      setMensajeError((error as Error).message);
    }
  }

  if (!idUsuario) {
    return <p>Iniciá sesión para ver tu perfil.</p>;
  }

  if (!perfil) {
    return mensajeError ? (
      <p role="alert">{mensajeError}</p>
    ) : (
      <p>Cargando tu perfil...</p>
    );
  }

    return (
    <>
      <Link to={RUTA_MESAS} className="boton boton--secundario">
        Volver a mesas
      </Link>

      <section className="perfil-pagina">
        <SelectorAvatar
          idUsuario={idUsuario}
          urlActual={perfil.avatar_url}
          nombre={perfil.nombre}
          onCambioAvatar={(urlNueva) =>
            setPerfil((anterior) => (anterior ? { ...anterior, avatar_url: urlNueva } : anterior))
          }
        />

        <form onSubmit={manejarGuardarNombre}>
          <label>
            Nombre
            <input
              type="text"
              value={nombreEditado}
              onChange={(evento) => setNombreEditado(evento.target.value)}
              maxLength={LONGITUD_MAXIMA_NOMBRE}
            />
          </label>
          <button type="submit">Guardar nombre</button>
        </form>

        {mensajeError && <p role="alert" className="mensaje-error">{mensajeError}</p>}
        {mensajeExito && <p className="mensaje-exito">{mensajeExito}</p>}
      </section>
    </>
  );
}