
import type { NuevaMesa } from "./NuevaMesa";

export interface PropsFormularioMesa {
  valorInicial?: NuevaMesa;
  textoBoton: string;
  onGuardar: (mesa: NuevaMesa) => Promise<void>;
}