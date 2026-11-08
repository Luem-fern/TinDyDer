
import type { ListaMesasPageProps } from "./tipos/ListaMesasPageProps";
import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import type { Mesa } from "./tipos/Mesa";
import type { MesaJugador } from "./tipos/MesaJugador";
import TarjetaMesa from "./TarjetaMesa";
import {
  ROL_DM,
  ROL_JUGADOR,
  TABLA_MESAS,
  TABLA_MESA_JUGADORES,
  FUNCION_UNIRSE_MESA,
  SIN_ELEMENTOS,
  MENSAJE_CARGANDO,
  MENSAJE_SIN_MESAS,
  MENSAJE_CONFIRMAR_BORRAR_MESA,
  MENSAJE_CONFIRMAR_SALIR_MESA,
  MENSAJE_MESA_NO_BORRADA,
  MENSAJE_SALIDA_NO_REGISTRADA,
  TEXTO_TITULO_MIS_MESAS,
  TEXTO_TITULO_OTRAS_MESAS,
  TEXTO_TITULO_MESAS_DISPONIBLES,
  TEXTO_SIN_MESAS_PROPIAS,
  TEXTO_SIN_OTRAS_MESAS,
  COLOR_ERROR,
} from "./constantes";



export default function ListaMesasPage({
  idUsuario,
  rolUsuario,
  marcaRecarga,
  alAbrirChat,
}: ListaMesasPageProps) {
  const [mesas, setMesas] = useState<Mesa[]>([]);
  const [idsMesasUnidas, setIdsMesasUnidas] = useState<string[]>([]);
  const [cargandoMesas, setCargandoMesas] = useState(true);
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [procesandoMesa, setProcesandoMesa] = useState<string | null>(null);
  const [marcaCambios, setMarcaCambios] = useState(() => new Date().toISOString());

  useEffect(() => {
    async function cargarDatos() {
      setCargandoMesas(true);

      const [resultadoMesas, resultadoUnidas] = await Promise.all([
        supabase.from(TABLA_MESAS).select("*").order("fecha_hora", { ascending: true }),
        supabase.from(TABLA_MESA_JUGADORES).select("mesa_id, usuario_id").eq("usuario_id", idUsuario),
      ]);

      setCargandoMesas(false);

      if (resultadoMesas.error) {
        setMensajeError(resultadoMesas.error.message);
        return;
      }

      setMesas((resultadoMesas.data as Mesa[]) ?? []);
      const registrosUnidos = (resultadoUnidas.data as MesaJugador[]) ?? [];
      setIdsMesasUnidas(registrosUnidos.map((registro) => registro.mesa_id));
    }

    cargarDatos();
  }, [marcaRecarga, marcaCambios, idUsuario]);

  async function unirseAMesa(idMesa: string) {
    setMensajeError(null);
    setProcesandoMesa(idMesa);

    const { error: errorUnion } = await supabase.rpc(FUNCION_UNIRSE_MESA, {
      id_mesa: idMesa,
    });

    setProcesandoMesa(null);

    if (errorUnion) {
      setMensajeError(errorUnion.message);
      return;
    }

    setMarcaCambios(new Date().toISOString());
  }

  async function borrarMesa(idMesa: string) {
    if (!window.confirm(MENSAJE_CONFIRMAR_BORRAR_MESA)) return;

    setMensajeError(null);
    setProcesandoMesa(idMesa);

    const { data: mesaBorrada, error: errorBorrado } = await supabase
      .from(TABLA_MESAS)
      .delete()
      .eq("id", idMesa)
      .select();

    setProcesandoMesa(null);

    if (errorBorrado) {
      setMensajeError(errorBorrado.message);
      return;
    }
    if (!mesaBorrada || mesaBorrada.length === SIN_ELEMENTOS) {
      setMensajeError(MENSAJE_MESA_NO_BORRADA);
      return;
    }

    setMarcaCambios(new Date().toISOString());
  }

  async function salirDeMesa(idMesa: string) {
    if (!window.confirm(MENSAJE_CONFIRMAR_SALIR_MESA)) return;

    setMensajeError(null);
    setProcesandoMesa(idMesa);

    const { data: registroBorrado, error: errorSalida } = await supabase
      .from(TABLA_MESA_JUGADORES)
      .delete()
      .eq("mesa_id", idMesa)
      .eq("usuario_id", idUsuario)
      .select();

    setProcesandoMesa(null);

    if (errorSalida) {
      setMensajeError(errorSalida.message);
      return;
    }
    if (!registroBorrado || registroBorrado.length === SIN_ELEMENTOS) {
      setMensajeError(MENSAJE_SALIDA_NO_REGISTRADA);
      return;
    }

    setMarcaCambios(new Date().toISOString());
  }

  function renderizarTarjeta(mesa: Mesa) {
    const estaUnido = idsMesasUnidas.includes(mesa.id);

    return (
      <TarjetaMesa
        key={mesa.id}
        mesa={mesa}
        esDelDm={mesa.dm_id === idUsuario}
        estaUnido={estaUnido}
        puedeUnirse={rolUsuario === ROL_JUGADOR && !estaUnido}
        estaProcesando={procesandoMesa === mesa.id}
        alAbrirChat={() => alAbrirChat(mesa.id)}
        alUnirse={() => unirseAMesa(mesa.id)}
        alBorrar={() => borrarMesa(mesa.id)}
        alSalir={() => salirDeMesa(mesa.id)}
      />
    );
  }

  if (cargandoMesas) return <p>{MENSAJE_CARGANDO}</p>;
  if (mensajeError !== null) return <p style={{ color: COLOR_ERROR }}>{mensajeError}</p>;
  if (mesas.length === SIN_ELEMENTOS) return <p>{MENSAJE_SIN_MESAS}</p>;

  if (rolUsuario === ROL_DM) {
    const mesasPropias = mesas.filter((mesa) => mesa.dm_id === idUsuario);
    const mesasAjenas = mesas.filter((mesa) => mesa.dm_id !== idUsuario);

    return (
      <section>
        <h2>{TEXTO_TITULO_MIS_MESAS}</h2>
        {mesasPropias.length === SIN_ELEMENTOS ? (
          <p>{TEXTO_SIN_MESAS_PROPIAS}</p>
        ) : (
          <ul>{mesasPropias.map(renderizarTarjeta)}</ul>
        )}

        <h2>{TEXTO_TITULO_OTRAS_MESAS}</h2>
        {mesasAjenas.length === SIN_ELEMENTOS ? (
          <p>{TEXTO_SIN_OTRAS_MESAS}</p>
        ) : (
          <ul>{mesasAjenas.map(renderizarTarjeta)}</ul>
        )}
      </section>
    );
  }

  return (
    <section>
      <h2>{TEXTO_TITULO_MESAS_DISPONIBLES}</h2>
      <ul>{mesas.map(renderizarTarjeta)}</ul>
    </section>
  );
}