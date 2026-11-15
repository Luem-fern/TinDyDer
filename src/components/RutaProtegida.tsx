import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { RUTA_LOGIN } from "../constants/reglas";
import { useSesion } from "../context/ProveedorSesion";

export function RutaProtegida({ children }: { children: ReactNode }) {
  const { usuario } = useSesion();
  console.log("RutaProtegida:", window.location.pathname, "usuario:", usuario);

  if (!usuario) {
    return <Navigate to={RUTA_LOGIN} replace />;
  }
  return <>{children}</>;
}
