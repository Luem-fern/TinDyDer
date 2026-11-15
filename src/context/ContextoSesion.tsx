
import { createContext } from "react";
import type { ValorSesion } from "../types/ValorSesion";

// El contexto solo guarda el valor. Lo leen el proveedor y el hook.
export const ContextoSesion = createContext<ValorSesion | null>(null);