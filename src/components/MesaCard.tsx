
import { Link } from "react-router-dom";
import { formatearFechaHora } from "../utils/formatearFechaHora";
import type { TarjetaMesaProps } from "../tipos/mesa/TarjetaMesaProps";

export function MesaCard({ mesa, puedeEditar, puedeBorrar, alEditar, alBorrar }: TarjetaMesaProps) {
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

        {(puedeEditar || puedeBorrar) && (
          <div className="tarjeta-mesa__acciones">
            {puedeEditar && (
              <button type="button" className="boton boton--secundario" onClick={alEditar}>
                Editar mesa
              </button>
            )}
            {puedeBorrar && (
              <button type="button" className="boton boton--peligro" onClick={alBorrar}>
                Borrar mesa
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}