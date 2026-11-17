
import type { Mesa } from "./Mesa";

export interface TarjetaMesaProps {
  mesa: Mesa;
  esDelDm: boolean;
  puedeEditar: boolean;
  puedeBorrar: boolean;
  alEditar: () => void;
  alBorrar: () => void;
  estaUnido?: boolean;
  puedeUnirse?: boolean;
  estaProcesando?: boolean;
  alUnirse?: () => void;
  alSalir?: () => void;
  alAbrirChat?: () => void;
}