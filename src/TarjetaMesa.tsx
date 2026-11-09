
import type { TarjetaMesaProps } from "./tipos/TarjetaMesaProps";
import {
  TAMANO_FOTO_MESA,
  AJUSTE_FOTO_MESA,
  TEXTO_ALT_FOTO_MESA,
  TEXTO_BOTON_UNIRSE,
  TEXTO_BOTON_ENTRAR_CHAT,
  TEXTO_BOTON_EDITAR_MESA,
  TEXTO_BOTON_BORRAR_MESA,
  TEXTO_BOTON_BORRANDO,
  TEXTO_BOTON_SALIR_MESA,
  TEXTO_BOTON_SALIENDO,
} from "./constantes";

export default function TarjetaMesa({
  mesa,
  esDelDm,
  estaUnido,
  puedeUnirse,
  puedeEditar,
  puedeBorrar,
  estaProcesando,
  alAbrirChat,
  alUnirse,
  alEditar,
  alBorrar,
  alSalir,
}: TarjetaMesaProps) {
  return (
    <li>
      {mesa.foto_url !== null && (
        <img
          src={mesa.foto_url}
          alt={TEXTO_ALT_FOTO_MESA}
          style={{
            width: TAMANO_FOTO_MESA,
            height: TAMANO_FOTO_MESA,
            objectFit: AJUSTE_FOTO_MESA,
          }}
        />
      )}

      <h3>
        {mesa.tipo_juego} ({mesa.modalidad})
      </h3>
      <p>{mesa.descripcion}</p>

      Lugar: {mesa.lugar}
      <br />
      Fecha: {new Date(mesa.fecha_hora).toLocaleString("es-AR")}
      <br />
      Cupo máximo: {mesa.max_jugadores} jugadores
      <br />

      {(estaUnido || esDelDm) && (
        <button onClick={alAbrirChat}>{TEXTO_BOTON_ENTRAR_CHAT}</button>
      )}

      {puedeUnirse && (
        <button disabled={estaProcesando} onClick={alUnirse}>
          {TEXTO_BOTON_UNIRSE}
        </button>
      )}

      {puedeEditar && (
        <button disabled={estaProcesando} onClick={alEditar}>
          {TEXTO_BOTON_EDITAR_MESA}
        </button>
      )}

      {puedeBorrar && (
        <button disabled={estaProcesando} onClick={alBorrar}>
          {estaProcesando ? TEXTO_BOTON_BORRANDO : TEXTO_BOTON_BORRAR_MESA}
        </button>
      )}

      {estaUnido && !esDelDm && (
        <button disabled={estaProcesando} onClick={alSalir}>
          {estaProcesando ? TEXTO_BOTON_SALIENDO : TEXTO_BOTON_SALIR_MESA}
        </button>
      )}
    </li>
  );
}