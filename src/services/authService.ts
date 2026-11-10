import { LARGO_MINIMO_PASSWORD } from "../constants/reglas";
import type { CredencialesLogin } from "../types/CredencialesLogin";
import type { DatosRegistro } from "../types/DatosRegistro";
import type { Usuario } from "../types/Usuario";
import type { UsuarioRegistrado } from "../types/UsuarioRegistrado";
import { usuariosRegistrados } from "./baseDeDatos";
import { pausar } from "./pausa";

function quitarPassword(usuarioRegistrado: UsuarioRegistrado): Usuario {
  const { password: _passwordOculta, ...usuarioPublico } = usuarioRegistrado;
  return usuarioPublico;
}

export async function iniciarSesion(credenciales: CredencialesLogin): Promise<Usuario> {
  await pausar();
  const usuarioEncontrado = usuariosRegistrados.find(
    (usuario) =>
      usuario.idUsuario === credenciales.idUsuario &&
      usuario.password === credenciales.password
  );
  if (!usuarioEncontrado) {
    throw new Error("El ID de usuario o la contraseña no coinciden.");
  }
  return quitarPassword(usuarioEncontrado);
}

export async function registrarUsuario(datos: DatosRegistro): Promise<Usuario> {
  await pausar();
  if (datos.password.length < LARGO_MINIMO_PASSWORD) {
    throw new Error(`La contraseña necesita al menos ${LARGO_MINIMO_PASSWORD} caracteres.`);
  }
  const idYaUsado = usuariosRegistrados.some((usuario) => usuario.idUsuario === datos.idUsuario);
  if (idYaUsado) {
    throw new Error("Ese ID de usuario ya existe. Probá con otro.");
  }
  const nuevoUsuario: UsuarioRegistrado = {
    id: crypto.randomUUID(),
    idUsuario: datos.idUsuario,
    nombre: datos.nombre,
    email: datos.email,
    rol: datos.rol,
    password: datos.password,
  };
  usuariosRegistrados.push(nuevoUsuario);
  return quitarPassword(nuevoUsuario);
}
