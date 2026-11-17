
import type { VistaAnonima } from "./VistaAnonima";

export interface RecuperarCuentaProps {
  modo: Extract<VistaAnonima, "recuperarId" | "recuperarPassword">;
  alVolver: () => void;
}