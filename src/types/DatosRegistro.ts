import type { Rol } from "./Rol";

export interface DatosRegistro {
  email: string;
  idUsuario: string;
  nombre: string;
  password: string;
  rol: Rol;
}
