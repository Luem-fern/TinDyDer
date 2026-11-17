
import type { DatosMesa } from "./DatosMesa";

export interface FormularioMesaProps {
  valoresIniciales?: DatosMesa;
  textoBoton: string;
  alEnviar: (datos: DatosMesa, fotoElegida: File | null) => Promise<string | null>;
  alCancelar?: () => void;
}