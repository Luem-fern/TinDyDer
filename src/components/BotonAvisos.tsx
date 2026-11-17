import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSesion } from "../context/useSesion";
import { contarNoLeidos, listarAvisos, marcarComoLeidos } from "../services/avisos/avisosService";
import type { Aviso } from "../tipos/avisos/Aviso";

function formatearFecha(fechaTexto: string): string | null {
  const fecha = new Date(fechaTexto);
  if (isNaN(fecha.getTime())) return null;

  const dia = fecha.toLocaleDateString("es-AR");
  const hora = fecha.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" });
  return `${dia} a las ${hora}`;
}

function textoAviso(aviso: Aviso): string {
  const cuando = aviso.fecha_hora ? formatearFecha(aviso.fecha_hora) : null;

  if (aviso.tipo === "mesa_nueva") {
    if (!aviso.tipo_juego || !cuando) return "Se creó una mesa de un juego de tus favoritos";
    return `Se creó una mesa del juego ${aviso.tipo_juego}, para el ${cuando}`;
  }

  if (!aviso.tipo_juego || !cuando) return "Hay un mensaje nuevo en una mesa";
  return `Hay un mensaje nuevo en la mesa de ${aviso.tipo_juego}, del ${cuando}`;
}

export function BotonAvisos() {
  const { usuario } = useSesion();
  const [noLeidos, setNoLeidos] = useState(0);
  const [panelAbierto, setPanelAbierto] = useState(false);
  const [avisos, setAvisos] = useState<Aviso[]>([]);

  useEffect(() => {
    if (!usuario) return;
    contarNoLeidos(usuario.id)
      .then(setNoLeidos)
      .catch(() => setNoLeidos(0));
  }, [usuario]);

  async function alternarPanel() {
    if (!usuario) return;

    if (panelAbierto) {
      setPanelAbierto(false);
      return;
    }

    setPanelAbierto(true);
    const lista = await listarAvisos(usuario.id);
    setAvisos(lista);
    await marcarComoLeidos(usuario.id);
    setNoLeidos(0);
  }

  if (!usuario) return null;

  return (
    <div className="avisos">
      <button type="button" className="boton boton--secundario" onClick={alternarPanel}>
        Avisos {noLeidos > 0 && <span className="avisos__contador">{noLeidos}</span>}
      </button>

      {panelAbierto && (
        <div className="avisos__panel">
          {avisos.length === 0 && <p className="vacio">No tenés avisos.</p>}
          <ul>
            {avisos.map((aviso) => (
              <li key={aviso.id} className={aviso.leido ? "aviso" : "aviso aviso--nuevo"}>
                <Link to={`/mesas/${aviso.mesa_id}`} onClick={() => setPanelAbierto(false)}>
                  {textoAviso(aviso)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}