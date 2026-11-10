import type { Rol } from "./Rol";

export interface Usuario {
  id: string;
  idUsuario: string;
  nombre: string;
  email: string;
  rol: Rol;
}
