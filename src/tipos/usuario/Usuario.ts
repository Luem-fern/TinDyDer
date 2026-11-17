import type { Rol } from "./Rol";

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: Rol;
  esAdmin: boolean;
}
