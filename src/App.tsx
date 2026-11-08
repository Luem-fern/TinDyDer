
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./supabaseClient";
import LoginPage from "./LoginPage";
import RegistroPage from "./RegistroPage";
import CrearMesaPage from "./CrearMesaPage";
import ListaMesasPage from "./ListaMesasPage";
import ChatMesaPage from "./ChatMesaPage";
import type { Rol } from "./tipos/Rol";
import {
  ROL_DM,
  MENSAJE_CARGANDO,
  TEXTO_IR_A_REGISTRO,
  TEXTO_IR_A_LOGIN,
  TEXTO_BOTON_SALIR,
} from "./constantes";

export default function App() {
  const [sesionActual, setSesionActual] = useState<Session | null>(null);
  const [cargandoSesion, setCargandoSesion] = useState(true);
  const [mostrandoRegistro, setMostrandoRegistro] = useState(false);
  const [marcaRecarga, setMarcaRecarga] = useState(() => new Date().toISOString());
  const [mesaChatActiva, setMesaChatActiva] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSesionActual(data.session);
      setCargandoSesion(false);
    });

    const {
      data: { subscription: suscripcion },
    } = supabase.auth.onAuthStateChange((_evento, sesionNueva) => {
      setSesionActual(sesionNueva);
    });

    return () => suscripcion.unsubscribe();
  }, []);

  if (cargandoSesion) return <p>{MENSAJE_CARGANDO}</p>;

  if (sesionActual === null) {
    return (
      <>
        {mostrandoRegistro ? <RegistroPage /> : <LoginPage />}
        <button onClick={() => setMostrandoRegistro(!mostrandoRegistro)}>
          {mostrandoRegistro ? TEXTO_IR_A_LOGIN : TEXTO_IR_A_REGISTRO}
        </button>
      </>
    );
  }

  const rolUsuario = sesionActual.user.user_metadata.rol as Rol;
  const nombreUsuario = sesionActual.user.user_metadata.nombre as string;

  return (
    <>
      <header>
        <button onClick={() => supabase.auth.signOut()}>{TEXTO_BOTON_SALIR}</button>
      </header>

      {mesaChatActiva !== null ? (
        <ChatMesaPage
          idMesa={mesaChatActiva}
          idUsuario={sesionActual.user.id}
          nombreUsuario={nombreUsuario}
          alVolver={() => setMesaChatActiva(null)}
        />
      ) : (
        <>
          {rolUsuario === ROL_DM && (
            <CrearMesaPage
              idDm={sesionActual.user.id}
              alCrearMesa={() => setMarcaRecarga(new Date().toISOString())}
            />
          )}

          <ListaMesasPage
            idUsuario={sesionActual.user.id}
            rolUsuario={rolUsuario}
            marcaRecarga={marcaRecarga}
            alAbrirChat={(idMesa) => setMesaChatActiva(idMesa)}
          />
        </>
      )}
    </>
  );
}