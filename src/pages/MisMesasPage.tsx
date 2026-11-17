import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { listarMesas } from "../services/mesas/listarMesas";
import { borrarMesa } from "../services/mesas/borrarMesa";
import { useSesion } from "../context/useSesion";
import { MesaCard } from "../components/MesaCard";
import type { Mesa } from "../tipos/mesa/Mesa";

export function MisMesasPage() {
  const { usuario } = useSesion();
  const navegar = useNavigate();
  const [mesas, setMesas] = useState<Mesa[]>([]);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  const recargarMesas = useCallback(async () => {
    if (!usuario) return;
    try {
      const todas = await listarMesas();
      setMesas(todas.filter((mesa) => mesa.idDuenio === usuario.id));
      setMensajeError(null);
    } catch (errorCarga) {
      setMensajeError(errorCarga instanceof Error ? errorCarga.message : "No se pudieron cargar tus mesas.");
    }
  }, [usuario]);

  useEffect(() => {
    recargarMesas();
  }, [recargarMesas]);

  async function manejarBorrado(mesa: Mesa) {
    const confirmado = window.confirm(`¿Borrar la mesa de ${mesa.tipoJuego}? No se puede deshacer.`);
    if (!confirmado) return;
    try {
      await borrarMesa(mesa.id);
      await recargarMesas();
    } catch (errorBorrado) {
      setMensajeError(errorBorrado instanceof Error ? errorBorrado.message : "No se pudo borrar la mesa.");
    }
  }

  if (!usuario) return null;

  return (
    <section className="pantalla">
      <Link to="/mesas" className="boton boton--secundario">
        Volver a mesas
      </Link>
      <h2>Mis mesas</h2>

      {mensajeError && <p role="alert" className="mensaje-error">{mensajeError}</p>}

      {mesas.length === 0 && !mensajeError && (
        <p className="vacio">Todavía no creaste ninguna mesa.</p>
      )}

      {mesas.map((mesa) => (
        <MesaCard
          key={mesa.id}
          mesa={mesa}
          esDelDm={true}
          puedeEditar={true}
          puedeBorrar={true}
          alEditar={() => navegar(`/mesas/${mesa.id}/editar`)}
          alBorrar={() => manejarBorrado(mesa)}
        />
      ))}
    </section>
  );
}