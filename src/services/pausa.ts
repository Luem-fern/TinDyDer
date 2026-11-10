import { PAUSA_SIMULADA_MS } from "../constants/reglas";

export function pausar(): Promise<void> {
  return new Promise((resolverPausa) => setTimeout(resolverPausa, PAUSA_SIMULADA_MS));
}
