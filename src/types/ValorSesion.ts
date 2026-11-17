
import type { CredencialesLogin } from "./CredencialesLogin";
import type { DatosRegistro } from "./DatosRegistro";
import type { Usuario } from "../tipos/usuario/Usuario";

export interface ValorSesion {
  usuario: Usuario | null;
  entrar: (credenciales: CredencialesLogin) => Promise<void>;
  registrarse: (datos: DatosRegistro) => Promise<void>;
  salir: () => Promise<void>;
}