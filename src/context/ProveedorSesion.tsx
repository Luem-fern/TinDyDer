import { createContext, useContext, useState, type ReactNode } from "react";
import type { CredencialesLogin } from "../types/CredencialesLogin";
import type { DatosRegistro } from "../types/DatosRegistro";
import type { Usuario } from "../types/Usuario";
import { iniciarSesion, registrarUsuario } from "../services/authService";

interface ValorSesion {
  usuario: Usuario | null;
  entrar: (credenciales: CredencialesLogin) => Promise<void>;
  registrarse: (datos: DatosRegistro) => Promise<void>;
  salir: () => void;
}

const ContextoSesion = createContext<ValorSesion | null>(null);

export function ProveedorSesion({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  async function entrar(credenciales: CredencialesLogin) {
    const usuarioLogueado = await iniciarSesion(credenciales);
    setUsuario(usuarioLogueado);
  }

  async function registrarse(datos: DatosRegistro) {
    const usuarioNuevo = await registrarUsuario(datos);
    setUsuario(usuarioNuevo);
  }

  function salir() {
    setUsuario(null);
  }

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
