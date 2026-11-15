
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSesion } from "../context/useSesion";
import { agregarFavorito, listarFavoritos, quitarFavorito } from "../services/favoritos";
import { listarJuegos } from "../services/juegos";

export function FavoritosPage() {
  const { usuario } = useSesion();
  const idUsuario = usuario?.id;
  const [juegos, setJuegos] = useState<string[]>([]);
  const [favoritos, setFavoritos] = useState<string[]>([]);
  const [cargando, setCargando] = useState(true);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  useEffect(() => {
    if (!idUsuario) return;

    async function cargarDatos() {
      try {
        const [juegosCargados, favoritosCargados] = await Promise.all([
          listarJuegos(),
          listarFavoritos(idUsuario!),
        ]);
        setJuegos(juegosCargados);
        setFavoritos(favoritosCargados);
      } catch (error) {
        setMensajeError(error instanceof Error ? error.message : "Algo salió mal.");
      } finally {
        setCargando(false);
      }
    }

    cargarDatos();
  }, [idUsuario]);

  if (!usuario) return null;

  async function alternarFavorito(juego: string) {
    setMensajeError(null);
    try {
      if (favoritos.includes(juego)) {
        await quitarFavorito(usuario!.id, juego);
        setFavoritos(favoritos.filter((favorito) => favorito !== juego));
      } else {
        await agregarFavorito(usuario!.id, juego);
        setFavoritos([...favoritos, juego]);
      }
    } catch (error) {
      setMensajeError(error instanceof Error ? error.message : "Algo salió mal.");
    }
  }

  return (
    <section className="pantalla">
      <Link to="/mesas">← Volver a mesas</Link>
      <h1 className="titulo-principal">Mis favoritos</h1>
      <p>Si marcás un juego, te avisamos por mail cuando se cree una mesa de ese juego.</p>

      {mensajeError && (
        <p className="mensaje-error" role="alert">
          {mensajeError}
        </p>
      )}

      {cargando ? (
        <p className="vacio">Cargando juegos…</p>
      ) : juegos.length === 0 ? (
        <p className="vacio">Todavía no hay juegos disponibles.</p>
      ) : (
        <ul className="lista-favoritos">
          {juegos.map((juego) => {
            const esFavorito = favoritos.includes(juego);
            return (
              <li key={juego} className="lista-favoritos__item">
                <span>{juego}</span>
                <button
                  type="button"
                  className={esFavorito ? "boton boton--peligro" : "boton boton--principal"}
                  onClick={() => alternarFavorito(juego)}
                >
                  {esFavorito ? "Quitar" : "Agregar"}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}