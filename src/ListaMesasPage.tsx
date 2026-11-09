
import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import TarjetaMesa from "./TarjetaMesa";
import FormularioMesa from "./FormularioMesa";
import { subirFotoMesa } from "./mesas/fotoMesa";
import { aFormatoInputFecha } from "./mesas/fechas";
import type { Mesa } from "./tipos/Mesa";
import type { MesaJugador } from "./tipos/MesaJugador";
import type { DatosMesa } from "./tipos/DatosMesa";
import type { ListaMesasPageProps } from "./tipos/ListaMesasPageProps";
import {
  ROL_DM,
  ROL_JUGADOR,
  ROL_ADMIN,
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
  MENSAJE_FOTO_NO_SUBIDA,
  MENSAJE_MESA_NO_ACTUALIZADA,
  TEXTO_BOTON_GUARDAR_CAMBIOS,
  TEXTO_TITULO_MIS_MESAS,
  TEXTO_TITULO_OTRAS_MESAS,
  TEXTO_TITULO_MESAS_DISPONIBLES,
  TEXTO_TITULO_TODAS_LAS_MESAS,
  TEXTO_SIN_MESAS_PROPIAS,
  TEXTO_SIN_OTRAS_MESAS,
  COLOR_ERROR,
} from "./constantes";

// Convierte una mesa guardada en los valores que usa el formulario.
function datosDesdeMesa(mesa: Mesa): DatosMesa {
  return {
    tipoJuego: mesa.tipo_juego,
    descripcion: mesa.descripcion,
    cupoJugadores: mesa.max_jugadores,
    lugar: mesa.lugar,
    fechaHora: aFormatoInputFecha(mesa.fecha_hora),
    modalidad: mesa.modalidad,
  };
}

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
  const [mesaEditando, setMesaEditando] = useState<Mesa | null>(null);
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

  async function guardarEdicion(
    mesaOriginal: Mesa,
    datos: DatosMesa,
    fotoNueva: File | null
  ): Promise<string | null> {
    let urlFoto = mesaOriginal.foto_url;

    if (fotoNueva !== null) {
      const urlSubida = await subirFotoMesa(idUsuario, fotoNueva);
      if (urlSubida === null) return MENSAJE_FOTO_NO_SUBIDA;
      urlFoto = urlSubida;
    }

    const { data: mesaActualizada, error: errorActualizacion } = await supabase
      .from(TABLA_MESAS)
      .update({
        tipo_juego: datos.tipoJuego,
        descripcion: datos.descripcion,
        max_jugadores: datos.cupoJugadores,
        lugar: datos.lugar,
        fecha_hora: new Date(datos.fechaHora).toISOString(),
        modalidad: datos.modalidad,
        foto_url: urlFoto,
      })
      .eq("id", mesaOriginal.id)
      .select();

    if (errorActualizacion) return errorActualizacion.message;
    if (!mesaActualizada || mesaActualizada.length === SIN_ELEMENTOS) {
      return MENSAJE_MESA_NO_ACTUALIZADA;
    }

    setMesaEditando(null);
    setMarcaCambios(new Date().toISOString());
    return null;
  }

  function renderizarTarjeta(mesa: Mesa) {
    if (mesaEditando !== null && mesaEditando.id === mesa.id) {
      return (
        <li key={mesa.id}>
          <FormularioMesa
            valoresIniciales={datosDesdeMesa(mesa)}
            textoBoton={TEXTO_BOTON_GUARDAR_CAMBIOS}
            alEnviar={(datos, fotoNueva) => guardarEdicion(mesa, datos, fotoNueva)}
            alCancelar={() => setMesaEditando(null)}
          />
        </li>
      );
    }

    const estaUnido = idsMesasUnidas.includes(mesa.id);
    const esDelDm = mesa.dm_id === idUsuario;

    return (
      <TarjetaMesa
        key={mesa.id}
        mesa={mesa}
        esDelDm={esDelDm}
        estaUnido={estaUnido}
        puedeUnirse={rolUsuario === ROL_JUGADOR && !estaUnido}
        puedeEditar={esDelDm}
        puedeBorrar={esDelDm || rolUsuario === ROL_ADMIN}
        estaProcesando={procesandoMesa === mesa.id}
        alAbrirChat={() => alAbrirChat(mesa.id)}
        alUnirse={() => unirseAMesa(mesa.id)}
        alEditar={() => setMesaEditando(mesa)}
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

  if (rolUsuario === ROL_ADMIN) {
    return (
      <section>
        <h2>{TEXTO_TITULO_TODAS_LAS_MESAS}</h2>
        <ul>{mesas.map(renderizarTarjeta)}</ul>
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