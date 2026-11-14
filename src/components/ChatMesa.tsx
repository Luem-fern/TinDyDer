
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useSesion } from "../context/ProveedorSesion";
import { supabase } from "../supabaseClient";

const TABLA_MENSAJES = "mensajes_mesa";
const MENSAJE_SIN_CHAT = "Todavía no hay mensajes. Escribí el primero.";
const MENSAJE_ERROR_CARGA = "No pudimos cargar los mensajes.";
const MENSAJE_ERROR_ENVIO = "No pudimos enviar el mensaje.";

interface FilaMensaje {
  id: string;
  autor_id: string;
  autor_nombre: string;
  contenido: string;
  created_at: string;
}

interface PropsChatMesa {
  idMesa: string;
}

export function ChatMesa({ idMesa }: PropsChatMesa) {
  const { usuario } = useSesion();
  const [mensajes, setMensajes] = useState<FilaMensaje[]>([]);
  const [borrador, setBorrador] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  const cargarMensajes = useCallback(async () => {
    const { data, error } = await supabase
      .from(TABLA_MENSAJES)
      .select("id, autor_id, autor_nombre, contenido, created_at")
      .eq("mesa_id", idMesa)
      .order("created_at", { ascending: true });

    if (error) {
      setMensajeError(MENSAJE_ERROR_CARGA);
      return;
    }
    setMensajes((data ?? []) as FilaMensaje[]);
  }, [idMesa]);

  useEffect(() => {
    cargarMensajes();
  }, [cargarMensajes]);

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const textoLimpio = borrador.trim();
    if (!textoLimpio || !usuario) return;

    setEnviando(true);
    setMensajeError(null);
    const { error } = await supabase.from(TABLA_MENSAJES).insert({
      mesa_id: idMesa,
      autor_id: usuario.id,
      autor_nombre: usuario.nombre,
      contenido: textoLimpio,
    });
    setEnviando(false);

    if (error) {
      setMensajeError(MENSAJE_ERROR_ENVIO);
      return;
    }
    setBorrador("");
    await cargarMensajes();
  }

  return (
    <section className="chat-mesa">
      <h2 className="subtitulo">Chat de la mesa</h2>

      <ul className="chat-mesa__lista">
        {mensajes.length === 0 && <li className="vacio">{MENSAJE_SIN_CHAT}</li>}
        {mensajes.map((mensaje) => (
          <li
            key={mensaje.id}
            className={mensaje.autor_id === usuario?.id ? "mensaje mensaje--propio" : "mensaje"}
          >
            <strong>{mensaje.autor_nombre}</strong>
            <p>{mensaje.contenido}</p>
          </li>
        ))}
      </ul>

      <form className="formulario" onSubmit={manejarEnvio}>
        <input
          type="text"
          value={borrador}
          placeholder="Escribí un mensaje"
          onChange={(evento) => setBorrador(evento.target.value)}
        />
        <button type="submit" className="boton boton--principal" disabled={enviando}>
          Enviar
        </button>
      </form>

      {mensajeError && <p className="mensaje-error" role="alert">{mensajeError}</p>}
    </section>
  );
}