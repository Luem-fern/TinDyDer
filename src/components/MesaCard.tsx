import type { Mesa } from "../types/Mesa";
import { Link } from "react-router-dom";
import { formatearFechaHora } from "../utils/formatearFechaHora";
import type { PropsMesaCard } from "../types/PropsMesaCard";

export function MesaCard({ mesa, esPropia, onEditar, onBorrar }: PropsMesaCard) {
  const modalidad = mesa.esVirtual ? "Virtual" : "Presencial";

  return (
    <article className="tarjeta-mesa">
      {mesa.fotoUrl && (
        <img className="tarjeta-mesa__foto" src={mesa.fotoUrl} alt={`Foto de la mesa de ${mesa.tipoJuego}`} />
      )}
      <div className="tarjeta-mesa__cuerpo">
        <h3 className="tarjeta-mesa__titulo">{mesa.tipoJuego}</h3>
        <p className="tarjeta-mesa__meta">
          DM: {mesa.nombreDuenio} · {modalidad} · hasta {mesa.maximoJugadores} jugadores
        </p>
        <p className="tarjeta-mesa__meta">
          {formatearFechaHora(mesa.fechaHora)} · {mesa.lugar}
        </p>
        {mesa.descripcion && <p className="tarjeta-mesa__descripcion">{mesa.descripcion}</p>}

        <Link to={`/mesas/${mesa.id}`} className="boton boton--principal">
          Ver mesa
        </Link>

        {esPropia && (
          <div className="tarjeta-mesa__acciones">
            <button type="button" className="boton boton--secundario" onClick={onEditar}>
              Editar mesa
            </button>
            <button type="button" className="boton boton--peligro" onClick={onBorrar}>
              Borrar mesa
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
