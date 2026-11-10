import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FormularioMesa } from "../components/FormularioMesa";
import { RUTA_MESAS } from "../constants/reglas";
import { useSesion } from "../context/ProveedorSesion";
import { actualizarMesa, obtenerMesa } from "../services/mesaService";
import type { Mesa } from "../types/Mesa";
import type { NuevaMesa } from "../types/NuevaMesa";

export function EditarMesaPage() {
  const { idMesa } = useParams<{ idMesa: string }>();
  const { usuario } = useSesion();
  const navegar = useNavigate();
  const [mesaCargada, setMesaCargada] = useState<Mesa | null | undefined>(undefined);

  useEffect(() => {
    if (!idMesa) return;
    obtenerMesa(idMesa).then((mesaEncontrada) => setMesaCargada(mesaEncontrada ?? null));
  }, [idMesa]);

  if (!usuario) return null;

  if (mesaCargada === undefined) {
    return <p className="vacio">Cargando mesa…</p>;
  }

  if (mesaCargada === null) {
    return (
      <section className="pantalla">
        <p className="mensaje-error">Esa mesa ya no existe.</p>
        <Link to={RUTA_MESAS}>Volver a las mesas</Link>
      </section>
    );
  }

  if (mesaCargada.idDuenio !== usuario.id) {
    return (
      <section className="pantalla">
        <p className="mensaje-error">Solo el DM que creó la mesa puede editarla.</p>
        <Link to={RUTA_MESAS}>Volver a las mesas</Link>
      </section>
    );
  }

  const valorInicial: NuevaMesa = {
    tipoJuego: mesaCargada.tipoJuego,
    maximoJugadores: mesaCargada.maximoJugadores,
    lugar: mesaCargada.lugar,
    fechaHora: mesaCargada.fechaHora,
    esVirtual: mesaCargada.esVirtual,
    descripcion: mesaCargada.descripcion,
    fotoUrl: mesaCargada.fotoUrl,
  };

  return (
    <section className="pantalla">
      <Link to={RUTA_MESAS} className="volver">
        ← Volver
      </Link>
      <h1 className="titulo-principal">Editar mesa</h1>
      <FormularioMesa
        valorInicial={valorInicial}
        textoBoton="Guardar cambios"
        onGuardar={async (cambios) => {
          await actualizarMesa(mesaCargada.id, cambios, usuario);
          navegar(RUTA_MESAS);
        }}
      />
    </section>
  );
}
