
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChatMesa } from "../components/ChatMesa";
import { useSesion } from "../context/ProveedorSesion";
import { obtenerMesa } from "../services/mesaService";
import { supabase } from "../supabaseClient";
import type { Mesa } from "../types/Mesa";

const TABLA_MESA_JUGADORES = "mesa_jugadores";
const FUNCION_UNIRSE_MESA = "unirse-mesa";
const MENSAJE_NO_EXISTE = "Esta mesa ya no existe.";
const MENSAJE_ERROR_CARGA = "No pudimos cargar la mesa.";
const MENSAJE_ERROR_UNIRSE = "No pudimos unirte a la mesa. Probá de nuevo.";

export function MesaDetallePage() {
  const { idMesa } = useParams();
  const { usuario } = useSesion();
  const [mesa, setMesa] = useState<Mesa | null>(null);
  const [esIntegrante, setEsIntegrante] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [uniendo, setUniendo] = useState(false);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  const cargarDatos = useCallback(async () => {
    if (!idMesa || !usuario) return;

    setCargando(true);
    try {
      const mesaEncontrada = await obtenerMesa(idMesa);
      setMesa(mesaEncontrada ?? null);

      const { data } = await supabase
        .from(TABLA_MESA_JUGADORES)
        .select("mesa_id")
        .eq("mesa_id", idMesa)
        .eq("usuario_id", usuario.id)
        .maybeSingle();
      setEsIntegrante(data !== null);
    } catch {
      setMensajeError(MENSAJE_ERROR_CARGA);
    } finally {
      setCargando(false);
    }
  }, [idMesa, usuario]);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  if (!usuario) return null;

  async function manejarUnirse() {
    if (!idMesa) return;

    setUniendo(true);
    setMensajeError(null);
    // La función usa la clave de servicio, así que no depende de la política de INSERT.
    const { error } = await supabase.functions.invoke(FUNCION_UNIRSE_MESA, {
      body: { mesa_id: idMesa },
    });
    setUniendo(false);

    if (error) {
      setMensajeError(MENSAJE_ERROR_UNIRSE);
      return;
    }
    await cargarDatos();
  }

  if (cargando) return <p className="vacio">Cargando mesa…</p>;
  if (!mesa) return <p className="vacio">{MENSAJE_NO_EXISTE}</p>;

  const esDuenio = mesa.idDuenio === usuario.id;

  return (
    <section className="pantalla">
      <Link to="/mesas">← Volver a mesas</Link>

      <h1 className="titulo-principal">{mesa.tipoJuego}</h1>
      <p>DM: {mesa.nombreDuenio} · {mesa.lugar}</p>
      {mesa.descripcion && <p>{mesa.descripcion}</p>}

      {mensajeError && <p className="mensaje-error" role="alert">{mensajeError}</p>}

      {esDuenio || esIntegrante ? (
        <ChatMesa idMesa={mesa.id} />
      ) : (
        <button
          type="button"
          className="boton boton--principal boton--ancho"
          onClick={manejarUnirse}
          disabled={uniendo}
        >
          {uniendo ? "Uniéndote…" : "Unirme a la mesa"}
        </button>
      )}
    </section>
  );
}