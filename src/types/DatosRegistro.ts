import type { Rol } from "./Rol";

export interface DatosRegistro {
  email: string;
  nombre: string;
  password: string;
  rol: Rol;
}
