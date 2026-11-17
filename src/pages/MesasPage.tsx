import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MesaCard } from "../components/MesaCard";
import { useSesion } from "../context/useSesion";
import { convertirseEnDm } from "../services/auth";
import { borrarMesa, listarMesas } from "../services/mesas";
import type { Mesa } from "../tipos/mesa/Mesa";
import AvatarUsuario from "../perfil/componentes/AvatarUsuario";
import { BotonAvisos } from "../components/BotonAvisos";

const ROL_DM = "DM";
const MENSAJE_CONFIRMAR_DM = "Vas a pasar a ser DM y podrás crear mesas. ¿Querés continuar?";
const MENSAJE_ERROR_ROL = "No pudimos cambiar tu rol.";

export function MesasPage() {
  const { usuario, salir } = useSesion();
  const navegar = useNavigate();
  const [mesas, setMesas] = useState<Mesa[]>([]);
  const [cargandoMesas, setCargandoMesas] = useState(true);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  const recargarMesas = useCallback(async () => {
    setCargandoMesas(true);
    setMesas(await listarMesas());
    setCargandoMesas(false);
  }, []);

  useEffect(() => {
    recargarMesas();
  }, [recargarMesas]);

  if (!usuario) return null;
  
  const esDM = usuario.rol === ROL_DM;
  const mesasPropias = mesas.filter((mesa) => mesa.idDuenio === usuario.id);
  const mesasDeOtrosDM = mesas.filter((mesa) => mesa.idDuenio !== usuario.id);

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

  async function manejarConvertirseEnDm() {
    const confirmado = window.confirm(MENSAJE_CONFIRMAR_DM);
    if (!confirmado) return;

    try {
      await convertirseEnDm();
      window.location.reload();
    } catch (errorRol) {
      setMensajeError(errorRol instanceof Error ? errorRol.message : MENSAJE_ERROR_ROL);
    }
  }

  const renderizarLista = (listaMesas: Mesa[], vacio: string) => {
  const mesasVisibles = usuario.esAdmin
    ? listaMesas
    : listaMesas.filter((mesa) => mesa.idDuenio !== usuario.id);

  if (mesasVisibles.length === 0) {
    return <p className="vacio">{vacio}</p>;
  }
  return mesasVisibles.map((mesa) => {
    const esDuenio = esDM && mesa.idDuenio === usuario.id;
    return (
      <MesaCard
        key={mesa.id}
        mesa={mesa}
        esDelDm={esDuenio}
        puedeEditar={esDuenio}
        puedeBorrar={esDuenio || usuario.esAdmin}
        alEditar={() => navegar(`/mesas/${mesa.id}/editar`)}
        alBorrar={() => manejarBorrado(mesa)}
      />
    );
  });
};

  return (
    <section className="pantalla">
      <header className="cabecera">
        <div className="saludo-usuario">
          <AvatarUsuario idUsuario={usuario.id} nombre={usuario.nombre} tamanio={48} />
          <p className="saludo">Hola, {usuario.nombre}</p>
        </div>
        <div className="cabecera__acciones">
          <Link to="/mis-mesas" className="boton boton--secundario">
            Mis mesas
          </Link>
          <BotonAvisos />
          <Link to="/favoritos" className="boton boton--secundario">
            Mis favoritos
          </Link>
          <Link to="/libros" className="boton boton--secundario">
            Libros
          </Link>
          <Link to="/perfil" className="boton boton--secundario">
            Mi perfil
          </Link>
          <button type="button" className="boton boton--ghost" onClick={salir}>
            Salir
          </button>
        </div>
      </header>

      {esDM && (
        <Link to="/mesas/nueva" className="boton boton--principal boton--ancho">
          Crear mesa
        </Link>
      )}

      {!esDM && (
        <button
          type="button"
          className="boton boton--secundario boton--ancho"
          onClick={manejarConvertirseEnDm}
        >
          Quiero ser DM
        </button>
      )}

      {mensajeError && (
        <p className="mensaje-error" role="alert">
          {mensajeError}
        </p>
      )}

      {cargandoMesas ? (
        <p className="vacio">Buscando mesas…</p>
      ) : esDM ? (
        <>
          <h2 className="subtitulo">Mis mesas</h2>
          {renderizarLista(mesasPropias, "Todavía no creaste ninguna mesa. Creá la primera arriba.")}
          <h2 className="subtitulo">Mesas de otros DM</h2>
          {renderizarLista(mesasDeOtrosDM, "Por ahora no hay mesas de otros DM.")}
        </>
      ) : (
        renderizarLista(mesas, "No hay mesas disponibles por ahora. Volvé más tarde.")
      )}
    </section>
  );
}