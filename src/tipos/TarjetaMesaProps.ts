
import type { Mesa } from "./Mesa";

export interface TarjetaMesaProps {
  mesa: Mesa;
  esDelDm: boolean;
  estaUnido: boolean;
  puedeUnirse: boolean;
  estaProcesando: boolean;
  alAbrirChat: () => void;
  alUnirse: () => void;
  alBorrar: () => void;
  alSalir: () => void;
}