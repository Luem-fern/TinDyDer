
import type { Mesa } from "./Mesa";

export interface TarjetaMesaProps {
  mesa: Mesa;
  esDelDm: boolean;
  estaUnido: boolean;
  puedeUnirse: boolean;
  puedeEditar: boolean;
  puedeBorrar: boolean;
  estaProcesando: boolean;
  alAbrirChat: () => void;
  alUnirse: () => void;
  alEditar: () => void;
  alBorrar: () => void;
  alSalir: () => void;
}