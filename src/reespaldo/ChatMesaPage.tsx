
import type { ChatMesaPageProps } from "./tipos/ChatMesaPagProps";
import { useEffect, useState, type SyntheticEvent } from "react";
import { supabase } from "./supabaseClient";
import type { MensajeMesa } from "./tipos/MensajeMesa";
import {
  TABLA_MENSAJES,
  ESQUEMA_PUBLICO,
  EVENTO_INSERT,
  SIN_ELEMENTOS,
  MENSAJE_CARGANDO,
  MENSAJE_SIN_MENSAJES,
  TEXTO_BOTON_VOLVER,
  TEXTO_BOTON_ENVIAR,
  TEXTO_PLACEHOLDER_MENSAJE,
  COLOR_ERROR,
} from "./constantes";



export default function ChatMesaPage({
  idMesa,
  idUsuario,
  nombreUsuario,
  alVolver,
}: ChatMesaPageProps) {
  const [mensajes, setMensajes] = useState<MensajeMesa[]>([]);
  const [textoNuevo, setTextoNuevo] = useState("");
  const [cargandoMensajes, setCargandoMensajes] = useState(true);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  useEffect(() => {
    async function cargarMensajes() {
      const { data, error: errorCarga } = await supabase
        .from(TABLA_MENSAJES)
        .select("*")
        .eq("mesa_id", idMesa)
        .order("created_at", { ascending: true });

      setCargandoMensajes(false);

      if (errorCarga) {
        setMensajeError(errorCarga.message);
        return;
      }
      setMensajes((data as MensajeMesa[]) ?? []);
    }

    cargarMensajes();

    // Escucha los mensajes nuevos de esta mesa en tiempo real
    const canalMensajes = supabase
      .channel(`mensajes-${idMesa}`)
      .on(
        "postgres_changes",
        {
          event: EVENTO_INSERT,
          schema: ESQUEMA_PUBLICO,
          table: TABLA_MENSAJES,
          filter: `mesa_id=eq.${idMesa}`,
        },
        (cambio) => {
          const mensajeNuevo = cambio.new as MensajeMesa;
          setMensajes((anteriores) =>
            anteriores.some((mensaje) => mensaje.id === mensajeNuevo.id)
              ? anteriores
              : [...anteriores, mensajeNuevo]
          );
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(canalMensajes);
    };
  }, [idMesa]);

  async function enviarMensaje(evento: SyntheticEvent<HTMLFormElement>) {
    evento.preventDefault();

    const textoLimpio = textoNuevo.trim();
    if (textoLimpio === "") return;

    setMensajeError(null);

    const { error: errorEnvio } = await supabase.from(TABLA_MENSAJES).insert({
      mesa_id: idMesa,
      autor_id: idUsuario,
      autor_nombre: nombreUsuario,
      contenido: textoLimpio,
    });

    if (errorEnvio) {
      setMensajeError(errorEnvio.message);
      return;
    }
    setTextoNuevo("");
  }

  if (cargandoMensajes) return <p>{MENSAJE_CARGANDO}</p>;

  return (
    <section>
      <button onClick={alVolver}>{TEXTO_BOTON_VOLVER}</button>
      <h2>Chat de la mesa</h2>

      {mensajes.length === SIN_ELEMENTOS && <p>{MENSAJE_SIN_MENSAJES}</p>}

      <ul>
        {mensajes.map((mensaje) => (
          <li key={mensaje.id}>
            <strong>{mensaje.autor_nombre}:</strong> {mensaje.contenido}
          </li>
        ))}
      </ul>

      {mensajeError !== null && <p style={{ color: COLOR_ERROR }}>{mensajeError}</p>}

      <form onSubmit={enviarMensaje}>
        <input
          value={textoNuevo}
          placeholder={TEXTO_PLACEHOLDER_MENSAJE}
          onChange={(cambio) => setTextoNuevo(cambio.target.value)}
        />
        <button type="submit">{TEXTO_BOTON_ENVIAR}</button>
      </form>
    </section>
  );
}