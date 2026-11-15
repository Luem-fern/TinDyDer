
import { useContext } from "react";
import { ContextoSesion } from "./ContextoSesion";
import type { ValorSesion } from "../types/ValorSesion";

const MENSAJE_FUERA_DE_PROVEEDOR = "useSesion debe usarse dentro de ProveedorSesion.";

export function useSesion(): ValorSesion {
  const valorSesion = useContext(ContextoSesion);
  if (!valorSesion) {
    throw new Error(MENSAJE_FUERA_DE_PROVEEDOR);
  }
  return valorSesion;
}