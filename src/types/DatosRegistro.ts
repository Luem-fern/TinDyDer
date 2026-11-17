import type { Rol } from "../tipos/usuario/Rol";

export interface DatosRegistro {
  email: string;
  nombre: string;
  password: string;
  rol: Rol;
}
