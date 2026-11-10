import type { Mesa } from "./Mesa";

export type NuevaMesa = Omit<Mesa, "id" | "idDuenio" | "nombreDuenio">;
