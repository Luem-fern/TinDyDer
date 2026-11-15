import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "../supabaseClient";
import { cerrarSesion, iniciarSesion, obtenerPerfil, registrarUsuario } from "../services/auth";
import type { CredencialesLogin } from "../types/CredencialesLogin";
import type { DatosRegistro } from "../types/DatosRegistro";
import type { Usuario } from "../types/Usuario";

interface ValorSesion {
  usuario: Usuario | null;
  entrar: (credenciales: CredencialesLogin) => Promise<void>;
  registrarse: (datos: DatosRegistro) => Promise<void>;
  salir: () => Promise<void>;
}

const ContextoSesion = createContext<ValorSesion | null>(null);

export function ProveedorSesion({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [cargandoSesion, setCargandoSesion] = useState(true);

  useEffect(() => {
    // Supabase avisa cada cambio de sesión, incluida la sesión inicial.
    const { data } = supabase.auth.onAuthStateChange(async (evento, sesion) => {
      console.log("Evento de sesión:", evento, "¿hay sesión?:", !!sesion);
      try {
        if (sesion?.user) {
          setUsuario(await obtenerPerfil(sesion.user.id, sesion.user.email ?? ""));
        } else {
          setUsuario(null);
        }
      } catch (error) {
        console.error("No se pudo cargar el perfil:", error);
        setUsuario(null);
      } finally {
        setCargandoSesion(false);
      }
    });

    return () => data.subscription.unsubscribe();
  }, []);

  async function entrar(credenciales: CredencialesLogin) {
    setUsuario(await iniciarSesion(credenciales));
  }

  async function registrarse(datos: DatosRegistro) {
    setUsuario(await registrarUsuario(datos));
  }

  async function salir() {
    await cerrarSesion();
    setUsuario(null);
  }

  if (cargandoSesion) return null;

  return (
    <ContextoSesion.Provider value={{ usuario, entrar, registrarse, salir }}>
      {children}
    </ContextoSesion.Provider>
  );
}

export function useSesion(): ValorSesion {
  const valorSesion = useContext(ContextoSesion);
  if (!valorSesion) {
    throw new Error("useSesion debe usarse dentro de ProveedorSesion.");
  }
  return valorSesion;
}