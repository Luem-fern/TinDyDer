import type { Usuario } from "./Usuario";

export interface UsuarioRegistrado extends Usuario {
  password: string;
}
