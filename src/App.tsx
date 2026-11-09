
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./supabaseClient";
import LoginPage from "./LoginPage";
import RegistroPage from "./RegistroPage";
import RecuperarCuentaPage from "./RecuperarCuentaPage";
import NuevaPasswordPage from "./NuevaPasswordPage";
import CrearMesaPage from "./CrearMesaPage";
import ListaMesasPage from "./ListaMesasPage";
import ChatMesaPage from "./ChatMesaPage";
import type { Rol } from "./tipos/Rol";
import type { VistaAnonima } from "./tipos/VistaAnonima";
import {
  ROL_DM,
  TABLA_PERFILES,
  EVENTO_RECUPERAR_CONTRASENA,
  MENSAJE_CARGANDO,
  TEXTO_IR_A_REGISTRO,
  TEXTO_IR_A_LOGIN,
  TEXTO_BOTON_SALIR,
} from "./constantes";

export default function App() {
  const [sesionActual, setSesionActual] = useState<Session | null>(null);
  const [rolUsuario, setRolUsuario] = useState<Rol | null>(null);
  const [cargandoSesion, setCargandoSesion] = useState(true);
  const [vistaAnonima, setVistaAnonima] = useState<VistaAnonima>("login");
  const [modoNuevaPassword, setModoNuevaPassword] = useState(false);
  const [marcaRecarga, setMarcaRecarga] = useState(() => new Date().toISOString());
  const [mesaChatActiva, setMesaChatActiva] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSesionActual(data.session);
      setCargandoSesion(false);
    });

    const {
      data: { subscription: suscripcion },
    } = supabase.auth.onAuthStateChange((evento, sesionNueva) => {
      if (evento === EVENTO_RECUPERAR_CONTRASENA) {
        setModoNuevaPassword(true);
      }
      setSesionActual(sesionNueva);
    });

    return () => suscripcion.unsubscribe();
  }, []);

  // El rol se lee de la tabla perfiles, que solo el servidor puede modificar.
  useEffect(() => {
    async function cargarRol() {
      if (sesionActual === null) {
        setRolUsuario(null);
        return;
      }

      const { data: perfil } = await supabase
        .from(TABLA_PERFILES)
        .select("rol")
        .eq("id", sesionActual.user.id)
        .single();

      setRolUsuario((perfil?.rol as Rol) ?? null);
    }

    cargarRol();
  }, [sesionActual]);

  if (cargandoSesion) return <p>{MENSAJE_CARGANDO}</p>;

  if (sesionActual !== null && modoNuevaPassword) {
    return <NuevaPasswordPage alTerminar={() => setModoNuevaPassword(false)} />;
  }

  if (sesionActual === null) {
    if (vistaAnonima === "registro") {
      return (
        <>
          <RegistroPage />
          <button onClick={() => setVistaAnonima("login")}>{TEXTO_IR_A_LOGIN}</button>
        </>
      );
    }

    if (vistaAnonima === "login") {
      return (
        <>
          <LoginPage alCambiarVista={setVistaAnonima} />
          <button onClick={() => setVistaAnonima("registro")}>{TEXTO_IR_A_REGISTRO}</button>
        </>
      );
    }

    return (
      <RecuperarCuentaPage
        modo={vistaAnonima}
        alVolver={() => setVistaAnonima("login")}
      />
    );
  }

  if (rolUsuario === null) return <p>{MENSAJE_CARGANDO}</p>;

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