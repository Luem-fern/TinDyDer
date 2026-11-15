
import type { Mesa } from "./Mesa";

export interface PropsMesaCard {
  mesa: Mesa;
  esPropia: boolean;
  onEditar?: () => void;
  onBorrar?: () => void;
}